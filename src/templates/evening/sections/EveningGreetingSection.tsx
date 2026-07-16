import { useInView } from 'react-intersection-observer';
import type { SiteContent } from '@/lib/schemas';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { EveningRedSection } from '@/templates/evening/components/EveningRedSection';
import { EveningWeddingRings } from '@/templates/evening/components/EveningWeddingRings';
import {
  defaultEveningInvitationText,
  defaultEveningInvitationTitle,
  EVE_CONTAINER,
  legacyEveningInvitationTexts,
} from '@/templates/evening/theme';
import { cn } from '@/lib/utils';

type EveningGreetingSectionProps = {
  content: SiteContent;
};

const isSameInvitation = (left: string[], right: readonly string[]) =>
  left.length === right.length && left.every((line, index) => line === right[index]);

const resolveEveningInvitationLines = (content: SiteContent) => {
  if (content.invitationText.length === 0) {
    return [...defaultEveningInvitationText];
  }

  const isLegacy = legacyEveningInvitationTexts.some((legacy) =>
    isSameInvitation(content.invitationText, legacy),
  );

  if (isLegacy) {
    return [...defaultEveningInvitationText];
  }

  return content.invitationText;
};

const formatGreetingTitle = (title: string) => {
  const words = title.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return { first: 'Наши', second: 'дорогие' };
  const first =
    words[0].charAt(0).toLocaleUpperCase('ru-RU') + words[0].slice(1).toLocaleLowerCase('ru-RU');
  const second = words
    .slice(1)
    .map((w) => w.toLocaleLowerCase('ru-RU'))
    .join(' ');
  return { first, second };
};

export const EveningGreetingSection = ({ content }: EveningGreetingSectionProps) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const animate = !prefersReducedMotion;
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.35,
    rootMargin: '0px 0px -18% 0px',
  });

  const invitationLines = resolveEveningInvitationLines(content);
  const invitationText = invitationLines
    .map((line) => line.trim())
    .filter(Boolean)
    .join(' ');
  const title =
    !content.classicLayout.invitationTitle ||
    content.classicLayout.invitationTitle === 'Дорогие родные!' ||
    content.classicLayout.invitationTitle === 'Дорогие родные и друзья!' ||
    content.classicLayout.invitationTitle === 'Любимые и близкие' ||
    content.classicLayout.invitationTitle === 'наши дорогие'
      ? defaultEveningInvitationTitle
      : content.classicLayout.invitationTitle;

  const displayTitle = title || 'Наши дорогие';
  const { first: titleFirst, second: titleSecond } = formatGreetingTitle(displayTitle);
  const show = !animate || inView;

  return (
    <EveningRedSection tornBottom="convex">
      <div ref={ref} className={cn(EVE_CONTAINER, 'relative px-5 py-12 sm:px-6 sm:py-14')}>
        <div className="relative mx-auto w-full max-w-[440px] text-center">
          <h2
            className={cn(
              'eve-greeting-calligraphy text-center text-[clamp(2.4rem,11vw,5rem)] leading-[0.82] transition-opacity duration-500 ease-out',
              show ? 'opacity-100' : 'opacity-0',
            )}
            aria-label={displayTitle}
          >
            <span className="block translate-x-[0.1em] pl-[8%] text-left sm:translate-x-[0.22em] sm:pl-[14%]">
              {titleFirst}
            </span>
            {titleSecond ? (
              <span className="-mt-1 block -translate-x-[0.1em] pr-[8%] text-right sm:-translate-x-[0.22em] sm:pr-[14%]">
                {titleSecond}
              </span>
            ) : null}
          </h2>

          <p
            className={cn(
              'mx-auto mt-7 w-full font-eve-body text-[clamp(1.05rem,3.5vw,1.5rem)] leading-[1.55] text-white/95 text-justify [text-align-last:center] transition-opacity duration-500 ease-out sm:mt-8',
              show ? 'opacity-100' : 'opacity-0',
            )}
            style={animate ? { transitionDelay: show ? '120ms' : '0ms' } : undefined}
          >
            {invitationText}
          </p>

          <div
            className={cn(
              'mt-5 flex justify-end pr-1 transition-opacity duration-500 ease-out',
              show ? 'opacity-100' : 'opacity-0',
            )}
            style={animate ? { transitionDelay: show ? '200ms' : '0ms' } : undefined}
          >
            <EveningWeddingRings
              animate={animate}
              className="h-[3.8rem] w-[4.15rem] sm:h-[5rem] sm:w-[5.45rem]"
            />
          </div>
        </div>
      </div>
    </EveningRedSection>
  );
};
