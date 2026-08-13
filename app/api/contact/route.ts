import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validation";
import { checkRateLimit, getClientIP } from "@/lib/rate-limit";
import { encodeOutput } from "@/lib/validation";

// Rate limit: 5 requests per minute per IP
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW = 60 * 1000;

export async function POST(request: Request) {
  try {
    // Get client IP for rate limiting
    const clientIP = getClientIP(request);

    // Check rate limit
    const rateLimitResult = checkRateLimit(
      clientIP,
      RATE_LIMIT_MAX,
      RATE_LIMIT_WINDOW
    );

    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        {
          status: 429,
          headers: {
            "Retry-After": String(
              Math.ceil(rateLimitResult.resetIn / 1000)
            ),
          },
        }
      );
    }

    // Parse request body
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request format." },
        { status: 400 }
      );
    }

    // Validate with Zod schema
    const validation = contactFormSchema.safeParse(body);

    if (!validation.success) {
      const errors = validation.error.flatten().fieldErrors;
      return NextResponse.json(
        { error: "Validation failed.", details: errors },
        { status: 400 }
      );
    }

    const { name, email, subject, message, website } = validation.data;

    // Honeypot check — if "website" field is filled, it's likely a bot
    if (website && website.length > 0) {
      // Silently accept but don't process (don't reveal honeypot detection)
      console.log(
        `[Contact] Honeypot triggered from ${clientIP} at ${new Date().toISOString()}`
      );
      return NextResponse.json({ success: true });
    }

    // Sanitize output for logging (defense in depth)
    const sanitizedData = {
      name: encodeOutput(name),
      email: encodeOutput(email),
      subject: encodeOutput(subject),
      message: encodeOutput(message),
    };

    // Log the contact submission (replace with email service in production)
    console.log("[Contact] New submission:", {
      ...sanitizedData,
      timestamp: new Date().toISOString(),
      ip: clientIP,
    });

    // TODO: Replace with actual email service
    // Example with Resend:
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'Portfolio Contact <noreply@yourdomain.com>',
    //   to: process.env.CONTACT_EMAIL,
    //   subject: `Portfolio Contact: ${sanitizedData.subject}`,
    //   text: `Name: ${sanitizedData.name}\nEmail: ${sanitizedData.email}\n\n${sanitizedData.message}`,
    // });

    return NextResponse.json(
      { success: true },
      {
        headers: {
          "X-RateLimit-Remaining": String(rateLimitResult.remaining),
        },
      }
    );
  } catch (error) {
    // Log error server-side, return generic message to client
    console.error("[Contact] Error processing submission:", error);

    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again later." },
      { status: 500 }
    );
  }
}

// Reject other methods
export async function GET() {
  return NextResponse.json(
    { error: "Method not allowed." },
    { status: 405 }
  );
}
