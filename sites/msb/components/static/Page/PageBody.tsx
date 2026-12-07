import { ProseWrapper } from '../ProseWrapper';
import React from 'react';

export type PageBodyViewProps = {
  noProse?: boolean;
  hideType?: boolean;
  actionSlot?: React.ReactNode;
  /** Shown above the title, e.g. "Service". */
  typeLabel?: string;
  title?: string | null;
  description?: string | null;
  /**
   * The rendered rich text. Pass nothing when there is no content, so the
   * description is shown instead.
   */
  children?: React.ReactNode;
};

export function PageBodyView(props: PageBodyViewProps) {
  if (!props.children && !props.description) {
    return null;
  }

  return (
    <ProseWrapper noProse={props.noProse}>
      {!props.hideType && (
        <p className="text-bold text-msb-base-dark! not-prose text-2xl font-bold capitalize">
          {props.typeLabel}
        </p>
      )}
      <h1 className="text-3xl">{props.title?.split(' --- ')[0]}</h1>
      {props.actionSlot}
      {props.children ? (
        props.children
      ) : props.description ? (
        <p>{props.description}</p>
      ) : undefined}
    </ProseWrapper>
  );
}
