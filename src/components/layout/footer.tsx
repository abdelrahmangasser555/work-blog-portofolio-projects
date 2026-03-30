import { Github, LinkedIn, Twitter, Globe } from "@/components/icons/social-icons";

const socialLinks = [
  { icon: Github, href: "https://github.com/abdelrahmangasser555", label: "GitHub" },
  { icon: LinkedIn, href: "https://www.linkedin.com/in/abdelrahman-gasser-74571127b", label: "LinkedIn" },
  { icon: Twitter, href: "https://x.com/gasser2005", label: "X / Twitter" },
  { icon: Globe, href: "https://abdelrahmangasser.tailoredtech.tech/", label: "Portfolio" },
];

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#solutions", label: "Solutions" },
  { href: "/blog", label: "Blog" },
  { href: "/solutions/drop-out", label: "DROP-OUT" },
];

export function GlobalFooter() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-neutral-950/50 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/logos/logo white.png"
              alt="AG Logo"
              className="h-10 w-auto"
            />
            <p className="max-w-sm text-sm leading-relaxed text-neutral-500">
              Entrepreneur &amp; builder. I ship open-source tools that solve real
              developer problems — then write about them.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center size-9 rounded-lg border border-white/[0.06] bg-white/[0.02] text-neutral-500 transition-all hover:bg-white/[0.08] hover:text-white"
                >
                  <link.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigate */}
          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-600">
              Navigate
            </p>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-neutral-500 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-600">
              Connect
            </p>
            <div className="flex flex-col gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-neutral-500 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-neutral-700">
            &copy; {new Date().getFullYear()} Abdelrahman Gasser. Ship it or shut up.
          </p>
          <p className="font-display text-sm text-neutral-600">
            Built by <span className="text-white">AG</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
