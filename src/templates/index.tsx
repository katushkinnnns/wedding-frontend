import { lazy, Suspense, type ComponentType, type ReactNode } from 'react';
import type { Site } from '@/lib/schemas';
import { cn } from '@/lib/utils';

type TemplateProps = {
  site: Site;
  isPlaying: boolean;
  isMuted: boolean;
  canPlayMusic: boolean;
  onPlayMusic?: () => void;
  onToggleMusic: () => void;
  onMuteToggle: () => void;
};

const EditorialTemplate = lazy(() =>
  import('@/templates/EditorialTemplate').then((m) => ({
    default: m.EditorialTemplate,
  })),
);

const Wedding1Template = lazy(() =>
  import('@/templates/wedding1/Wedding1Template').then((m) => ({
    default: m.Wedding1Template,
  })),
);

const EveningTemplate = lazy(() =>
  import('@/templates/evening/EveningTemplate').then((m) => ({
    default: m.EveningTemplate,
  })),
);

const Wedding2Template = lazy(() =>
  import('@/templates/wedding2/Wedding2Template').then((m) => ({
    default: m.Wedding2Template,
  })),
);

const resolveTemplate = (slug: string): ComponentType<TemplateProps> => {
  if (slug === 'wedding_1') return Wedding1Template;
  if (slug === 'wedding_2') return Wedding2Template;
  if (slug === 'evening') return EveningTemplate;
  return EditorialTemplate;
};

export const TemplateRenderer = (props: TemplateProps) => {
  const slug = props.site.template?.slug || 'editorial';
  const Template = resolveTemplate(slug);

  return (
    <Suspense fallback={null}>
      <Template {...props} />
    </Suspense>
  );
};

export const AdminLayout = ({ children }: { children: ReactNode }) => (
  <div className={cn('min-h-screen bg-cream')}>{children}</div>
);
