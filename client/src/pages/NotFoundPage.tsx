import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="bg-snow pt-32 pb-28 text-ink sm:pt-40">
      <div className="nomlyi-container max-w-2xl text-center">
        <svg
          viewBox="0 0 320 90"
          className="mx-auto h-20 w-72"
          role="img"
          aria-label="Minimal Dhauladhar mountain ridge outline"
        >
          <path
            d="M 10 78 L 78 30 L 128 56 L 194 18 L 252 54 L 310 78"
            fill="none"
            stroke="#2B4A8F"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="194" cy="18" r="5" fill="#FF7A3D" />
        </svg>

        <p className="type-eyebrow mt-4 text-coral-ink">404 · Trail not on our map</p>
        <h1 className="type-display mt-3 text-predawn">
          This path leads off the{' '}
          <span className="editorial-accent">ridge.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[16px] leading-relaxed text-ink/76">
          The page you are looking for is not here, or has moved to a quieter hill lane. Let us
          guide you back to the main trail.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button to="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
            Back to Home
          </Button>
          <Button to="/spaces" variant="outline" size="md">
            Explore spaces
          </Button>
        </div>
      </div>
    </div>
  );
}
