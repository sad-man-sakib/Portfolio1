import type { ReactNode, ElementType, HTMLAttributes } from 'react';

/** Common prop patterns for composition */
export interface WithChildren {
  children: ReactNode;
}

export interface WithClassName {
  className?: string;
}

export interface WithChildrenAndClassName extends WithChildren, WithClassName {}

/** Polymorphic component support */
export type AsProp<E extends ElementType = ElementType> = {
  as?: E;
};

/** Section component props */
export interface SectionProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'>, WithChildrenAndClassName {
  id?: string;
  spacing?: 'none' | 'compact' | 'default' | 'spacious';
}

/** Container component props */
export interface ContainerProps extends WithChildrenAndClassName {
  size?: 'narrow' | 'default' | 'wide' | 'full';
  as?: ElementType;
}

/** Button variants */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'lg';

/** Heading levels */
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';

/** Text variants */
export type TextSize = 'sm' | 'base' | 'lg' | 'xl';
export type TextColor = 'default' | 'muted' | 'accent';

/** Card variants */
export type CardVariant = 'default' | 'glass' | 'elevated';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

/** Animation direction */
export type RevealDirection = 'up' | 'down' | 'left' | 'right';

/** Navigation */
export interface NavItem {
  label: string;
  href: string;
  sectionId?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}
