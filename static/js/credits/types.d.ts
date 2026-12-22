// Shape of the credits dialog data. Hugo writes it from data/credits.toml.
export interface CreditLink { label: string; href: string; detail?: string; game?: boolean }
export interface CreditPair { term: string; detail: string; href?: string }
export type CreditSection =
  | { kind: 'pairs'; id: string; heading: string; items: CreditPair[] }
  | { kind: 'notes'; id: string; heading: string; items: string[] }
  | { kind: 'links'; id: string; heading: string; items: CreditLink[] };
export interface CreditsContent {
  eyebrow: string;
  title: string;
  lede: string;
  contact: { heading: string; body: string; primary: CreditLink; more: CreditLink[] };
  sections: CreditSection[];
  footer: string;
}
