import type { SiteContent } from '@/lib/schemas';

import { EVE_ASSETS } from '@/templates/evening/assets';

import { EveningBlackSection } from '@/templates/evening/components/EveningBlackSection';

import { EveningRedSection } from '@/templates/evening/components/EveningRedSection';

import { EVE_CONTAINER } from '@/templates/evening/theme';

import { MusicControlSection } from '@/sections/MusicControlSection';

import { cn } from '@/lib/utils';



type EveningSignatureMusicControl = {

  isPlaying: boolean;

  canPlay: boolean;

  onToggleMusic: () => void;

};



type EveningSignatureSectionProps = {

  content: SiteContent;

  /** Чередование: после красного блока — чёрный, после чёрного — красный */

  tone?: 'red' | 'black';

  musicControl?: EveningSignatureMusicControl;

};



export const EveningSignatureSection = ({

  content,

  tone = 'red',

  musicControl,

}: EveningSignatureSectionProps) => {

  const Section = tone === 'black' ? EveningBlackSection : EveningRedSection;




  return (

    <div>

      <Section>

        {musicControl && (

          <MusicControlSection

            content={content}

            isPlaying={musicControl.isPlaying}

            canPlay={musicControl.canPlay}

            onToggleMusic={musicControl.onToggleMusic}

          />

        )}



        <div className={cn(EVE_CONTAINER, 'px-5 py-12 text-center sm:px-6 sm:py-16')}>

          <p className="font-eve-body text-[clamp(1.1rem,3.5vw,1.5rem)] text-white/90">С любовью,</p>



          <div className="mx-auto mt-6 flex max-w-[420px] justify-center px-2">

            <img

              src={EVE_ASSETS.signature}

              alt=""

              aria-hidden

              className="h-auto w-full max-w-[340px] object-contain opacity-95"

              loading="lazy"

            />

          </div>



          <p className="mt-4 break-words px-2 text-balance font-eve-script text-[clamp(2rem,9vw,4rem)] leading-none text-white">

            {content.coupleNames}

          </p>



          {content.footerBadge.show && (

            <p className="mt-10 font-eve-body text-sm uppercase tracking-[0.2em] text-white/60">

              {content.footerBadge.text}

            </p>

          )}

        </div>

      </Section>

    </div>

  );

};

