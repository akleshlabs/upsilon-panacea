export interface HeroAction {
  label: string;
  href: string;
  variant: 'primary' | 'frosted';
}

export interface HeroStat {
  value: string;
  label: string;
}