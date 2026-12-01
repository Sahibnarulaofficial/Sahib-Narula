export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-brand-detail">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 flex flex-col md:flex-row items-start justify-between gap-8">

        {/* Brand */}
        <div className="flex flex-col items-start gap-1.5">
          <span className="font-orbitron text-sm font-bold text-content-primary tracking-[0.2em]">
            SAHIB NARULA
          </span>
          <span className="font-mono text-[10px] text-content-secondary/40 tracking-[0.25em]">
            AI · AUTOMATION · SOFTWARE
          </span>
        </div>

        {/* Site navigation — crawlable internal links */}
        <nav aria-label="Footer site links">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {[
              { label: 'Home',       href: '/'            },
              { label: 'About',      href: '/#about'      },
              { label: 'Projects',   href: '/#projects'   },
              { label: 'Experience', href: '/#experience' },
              { label: 'Contact',    href: '/#contact'    },
              { label: 'FAQ',        href: '/#faq'        },
            ].map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="font-mono text-[10px] text-content-secondary/40 hover:text-accent transition-colors duration-200 tracking-widest uppercase"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Copyright */}
        <div className="font-mono text-[10px] text-content-secondary/30 tracking-wider">
          © {year} SAHIB NARULA. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  )
}
