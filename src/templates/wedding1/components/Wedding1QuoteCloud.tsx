import { W1_ASSETS } from '@/templates/wedding1/assets';

type Wedding1QuoteCloudProps = {
  quote: string;
  author?: string;
};

export const Wedding1QuoteCloud = ({ quote, author }: Wedding1QuoteCloudProps) => (
  <figure className="mx-auto flex w-full max-w-[520px] flex-col items-center">
    <div className="relative w-full">
      <img
        src={W1_ASSETS.cloud}
        alt=""
        aria-hidden
        className="block h-auto w-full drop-shadow-[0_10px_24px_rgba(110,146,202,0.14)]"
        loading="lazy"
      />
      <blockquote className="absolute inset-0 flex items-center justify-center px-[20%] py-[18%] text-center">
        <p className="font-w1-heading text-[clamp(0.82rem,2.4vw,1.15rem)] font-normal leading-[1.35] text-black">
          {quote}
        </p>
      </blockquote>
    </div>
    {author && (
      <figcaption className="mt-3 px-4 text-center">
        <cite className="font-w1-body text-[clamp(0.9rem,2.2vw,1.05rem)] font-medium not-italic text-black/65">
          {author}
        </cite>
      </figcaption>
    )}
  </figure>
);
