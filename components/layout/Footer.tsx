import { Shield, Mail, FileText, ArrowRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { personalInfo } from "@/data/personal";


export function Footer() {
  return (
    <footer className="border-t border-border" role="contentinfo">
      {/* CTA Section */}
      <div className="container py-12">
        <div className="card p-8 md:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* CTA */}
            <div className="lg:col-span-1">
              <h2 className="text-lg font-bold text-foreground mb-2">
                Let&apos;s Build Something Secure!
              </h2>
              <p className="text-sm text-secondary leading-relaxed mb-4">
                Have a project or opportunity in mind? I&apos;m always open to
                discussing new ideas.
              </p>
              <a href={`mailto:${personalInfo.social.email}`} className="btn-primary">
                GET IN TOUCH
                <ArrowRight size={16} />
              </a>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2">
                {["About", "Skills", "Projects", "Experience", "Certifications"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href={`#${item.toLowerCase().replace(" ", "-")}`}
                        className="text-sm text-secondary hover:text-accent transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h3 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4">
                Connect
              </h3>
              <div className="space-y-2">
                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-secondary hover:text-accent transition-colors"
                >
                  <GithubIcon size={14} />
                  GitHub
                </a>
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-secondary hover:text-accent transition-colors"
                >
                  <LinkedinIcon size={14} />
                  LinkedIn
                </a>
                <a
                  href={`mailto:${personalInfo.social.email}`}
                  className="flex items-center gap-2 text-sm text-secondary hover:text-accent transition-colors"
                >
                  <Mail size={14} />
                  Email
                </a>
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-secondary hover:text-accent transition-colors"
                >
                  <FileText size={14} />
                  Resume
                </a>
              </div>
            </div>

            {/* Current Status */}
            <div>
              <h3 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4">
                Current Status
              </h3>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-medium text-foreground">
                  Available for opportunities
                </span>
              </div>
              <p className="text-2xl font-bold italic text-accent/70" style={{ fontFamily: "'Caveat', cursive" }}>
                Let&apos;s Work Together!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="container py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <p className="text-xs text-muted">
              &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-muted">
            <span>Built with Next.js</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              Secured with <Shield size={10} className="text-accent" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
