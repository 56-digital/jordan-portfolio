import type { PortableTextBlock } from '@portabletext/types';

export interface LogoCard {
  caption?: string;
  color?: string;
  link?: string;
  linkText?: string;
  logoFile?: string;
  logoWidth?: number;
  logoHeight?: number;
}

export interface CaseStudySlide {
  image?: string;
  /** Body copy — supports headings, bold/italic, and lists. */
  richText?: PortableTextBlock[];
  title?: string;
  showVideoControls?: boolean;
  /** Extra media shown in a grid under the main media. */
  gallery?: string[];
}

export interface CaseStudy {
  title?: string;
  role?: string[];
  slides?: CaseStudySlide[];
  /** Password-gated: content stripped from the homepage, opens /work/<slug>. */
  locked?: boolean;
}

export interface PortfolioContent {
  logoCards: Record<string, LogoCard>;
  caseStudies: Record<string, CaseStudy>;
  paragraphs: string[];
  paragraphBlocks?: PortfolioParagraphBlock[];
  contactEmail?: string;
}

export interface PortfolioReferenceMarkDef {
  _key: string;
  _type: string;
  logoId?: string;
  referenceType?: string;
}

export interface PortfolioParagraphSpan {
  _key: string;
  _type: 'span';
  text: string;
  marks?: string[];
}

export interface PortfolioParagraphBlock {
  _key: string;
  _type: 'block';
  style?: string;
  children: PortfolioParagraphSpan[];
  markDefs?: PortfolioReferenceMarkDef[];
}

export interface LogoDefinition {
  id: string;
  variant: 'name' | 'logo';
  className: string;
  imageSrc?: string;
  text?: string;
  alt?: string;
  hoverImage?: string;
  defaultCaption?: string;
  defaultColor?: string;
  captionPosition?: 'top' | 'bottom';
  /** Horizontal anchor for the hover preview image. Defaults to 'center'. */
  hoverAnchor?: 'left' | 'center' | 'right';
}

export interface ParagraphToken {
  id: string;
  raw: string;
}
