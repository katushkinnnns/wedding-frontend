import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type { RsvpQuestion, SiteContent } from '@/lib/schemas';
import { useRsvpSubmit } from '@/hooks/useApi';
import { FadeIn } from '@/components/FadeIn';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { defaultRsvpQuestions } from '@/lib/siteContent';
import { cn } from '@/lib/utils';
import { useTemplateSpacing } from '@/templates/TemplateSpacingContext';

const RSVP_KEY = 'curwedding_rsvp_sent';

type RsvpSectionProps = {
  slug: string;
  content: SiteContent;
};

const buildDefaultValues = (questions: RsvpQuestion[]) => {
  const values: Record<string, string> = {};
  questions.forEach((question) => {
    if ((question.type === 'radio' || question.type === 'select') && question.options?.length) {
      values[question.id] = question.options[0];
    } else {
      values[question.id] = '';
    }
  });
  return values;
};

export const RsvpSection = ({ slug, content }: RsvpSectionProps) => {
  const spacing = useTemplateSpacing();
  const [sent, setSent] = useState(() => localStorage.getItem(`${RSVP_KEY}_${slug}`) === 'true');
  const mutation = useRsvpSubmit(slug);
  const questions =
    content.rsvpQuestions?.length > 0 ? content.rsvpQuestions : defaultRsvpQuestions();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Record<string, string>>({
    defaultValues: buildDefaultValues(questions),
  });

  const onSubmit = async (data: Record<string, string>) => {
    await mutation.mutateAsync({ answers: data });
    localStorage.setItem(`${RSVP_KEY}_${slug}`, 'true');
    setSent(true);
  };

  if (sent) return null;

  const renderField = (question: RsvpQuestion) => {
    const error = errors[question.id]?.message as string | undefined;

    if (question.type === 'textarea') {
      return (
        <div key={question.id}>
          <Label htmlFor={question.id}>{question.label}</Label>
          {question.id === 'giftWishes' && content.giftWishesHint && (
            <p className="invite-body text-xs mb-2 opacity-70">{content.giftWishesHint}</p>
          )}
          <Textarea
            id={question.id}
            rows={3}
            {...register(question.id, { required: question.required ? 'Обязательное поле' : false })}
            aria-invalid={!!error}
          />
          {error && <p className="text-red-600 text-sm mt-1 invite-ui">{error}</p>}
        </div>
      );
    }

    if (question.type === 'radio') {
      const options = question.options || [];
      return (
        <fieldset key={question.id}>
          <legend className="mb-3">{question.label}</legend>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-6 invite-ui text-sm">
            {options.map((option) => (
              <label key={option} className="flex items-center gap-2 cursor-pointer normal-case tracking-normal font-normal">
                <input
                  type="radio"
                  value={option}
                  {...register(question.id, { required: question.required ? 'Выберите вариант' : false })}
                  className="accent-charcoal"
                />
                {option}
              </label>
            ))}
          </div>
          {error && <p className="text-red-600 text-sm mt-1 invite-ui">{error}</p>}
        </fieldset>
      );
    }

    if (question.type === 'select') {
      const options = question.options || [];
      return (
        <div key={question.id}>
          <Label htmlFor={question.id}>{question.label}</Label>
          <select
            id={question.id}
            className="invite-ui flex h-11 w-full rounded-sm border border-charcoal/20 bg-white px-4 text-sm"
            {...register(question.id, { required: question.required ? 'Выберите вариант' : false })}
            aria-invalid={!!error}
          >
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {error && <p className="text-red-600 text-sm mt-1 invite-ui">{error}</p>}
        </div>
      );
    }

    return (
      <div key={question.id}>
        <Label htmlFor={question.id}>{question.label}</Label>
        <Input
          id={question.id}
          {...register(question.id, { required: question.required ? 'Обязательное поле' : false })}
          aria-invalid={!!error}
        />
        {error && <p className="text-red-600 text-sm mt-1 invite-ui">{error}</p>}
      </div>
    );
  };

  return (
    <section className={cn('px-6 max-w-lg mx-auto', spacing.block)}>
      <FadeIn direction="right" distance={80} duration={1.5}>
        <h2 className="invite-title text-[clamp(2.25rem,8vw,3.75rem)] text-center mb-10">Анкета гостя</h2>
        <form
          key={questions.map((question) => question.id).join('-')}
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
        >
          {questions.map(renderField)}
          {mutation.isError && (
            <p className="text-red-600 text-sm invite-ui">{(mutation.error as Error).message}</p>
          )}
          <Button type="submit" className="w-full invite-ui uppercase tracking-[0.15em] text-xs" disabled={mutation.isPending}>
            {mutation.isPending ? 'Отправка...' : 'Заполнить анкету'}
          </Button>
        </form>
      </FadeIn>
    </section>
  );
};
