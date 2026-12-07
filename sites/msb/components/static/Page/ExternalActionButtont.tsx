import type { ExternalLink } from '@msb/cms-sdk';
import { LinkButton } from '../LinkButton';
import { ComponentProps } from 'react';

type ButtonProps = {
  blockOnMobile?: boolean;
} & Omit<ComponentProps<typeof LinkButton>, 'href'>;

/** A button for a CMS external link. Shows nothing when it has no URL. */
export function ExternalLinkButton({
  link,
  ...props
}: { link?: Pick<ExternalLink, 'label' | 'url'> | null } & ButtonProps) {
  if (!link?.url) return null;

  return (
    <LinkButton href={link.url} {...props}>
      {link.label}
    </LinkButton>
  );
}
