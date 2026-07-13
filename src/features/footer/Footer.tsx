import { siteConfig, footerColumns } from "@/data/content";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

/**
 * Premium, glassmorphic footer.
 * Server Component: No interactivity required, keeping JS bundle minimal.
 */
export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-border bg-background/80 backdrop-blur-md">
      <SectionWrapper className="pt-16 pb-0">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          
          {/* ─── Brand & Mission Column ─── */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-sm font-bold text-primary-foreground">U</span>
              </div>
              <span className="text-lg font-semibold tracking-wide text-foreground">
                {siteConfig.shortName}
              </span>
            </div>
            <p className="max-w-md text-sm text-foreground/60 leading-relaxed">
              {siteConfig.mission}
            </p>
          </div>

          {/* ─── Navigation Columns ─── */}
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
                {column.title}
              </h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-foreground/60 transition-colors duration-200 hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ─── Bottom Bar (Copyright) ─── */}
        <div className="mt-16 border-t border-border pt-8 text-center">
          <p className="text-xs text-foreground/40">
            {siteConfig.copyright}
          </p>
        </div>
      </SectionWrapper>
    </footer>
  );
}