import { FragmentType, getFragmentData, gql } from '@msb/js-sdk/gql';
import type { ExternalLink } from '@msb/cms-sdk';
import { LinkButton } from '../LinkButton';
import { ComponentProps } from 'react';

const externalActionFragment = gql(`
  fragment ExternalActionButton on ExternalLink {
    label
    url {
      url
    }
  }
`);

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

/** For Keystone GraphQL pages. Maps the `ExternalActionButton` fragment. */
export function ExternalActionButton({
  action: a,
  ...props
}: {
  action?: FragmentType<typeof externalActionFragment> | null;
} & ButtonProps) {
  const action = getFragmentData(externalActionFragment, a);
  return (
    <ExternalLinkButton
      link={
        action
          ? { label: action.label ?? '', url: action.url?.url ?? '' }
          : null
      }
      {...props}
    />
  );
}
