import { Hero } from '@matsugov/ui';

export function PageHeroImageView(props: { image?: string | null }) {
  if (!props.image) {
    return null;
  }

  return <Hero image={props.image} />;
}
