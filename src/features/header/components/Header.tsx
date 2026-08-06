import Link from 'next/link';
import { Activity, ArrowRight, Compass, Layers, type LucideIcon } from 'lucide-react';
import { Container } from '@/components/Container/Container';
import { Button } from '@/components/Button/Button';

interface HeaderNavItem {
  label: string;
  href: string;
  Icon: LucideIcon;
}

/*
  CONTENT.md 2.1: icon-only matrix. The pointer-capsule tooltip reveal
  (DESIGN.md 4.4) arrives in Phase B with the custom cursor.
  Every target holds a 44x44px bounding box (SKILL.md 3).
*/
const NAV_ITEMS: HeaderNavItem[] = [
  { label: 'Ecosystems', href: '#ecosystems', Icon: Layers },
  { label: 'Solutions', href: '#atlas', Icon: Compass },
  { label: 'Expertise', href: '#expertise', Icon: Activity },
];

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <Container className="flex flex-wrap items-center justify-between gap-y-3 py-5">
        <Link href="/" className="flex min-h-11 items-center gap-3" aria-label="Upsilon Panacea home">
          <span aria-hidden="true" className="inline-block size-2.5 bg-brand" />
          <span className="font-display text-lg font-bold tracking-tight">Upsilon Panacea</span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label="Primary" className="flex items-center">
            {NAV_ITEMS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                data-cursor={label}
                className="grid size-11 place-items-center text-white/70 transition-colors duration-200 hover:text-brand-bright"
              >
                <Icon className="size-5" aria-hidden="true" />
              </a>
            ))}
          </nav>
          <Button href="/contact">
            Get Started
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </header>
  );
}