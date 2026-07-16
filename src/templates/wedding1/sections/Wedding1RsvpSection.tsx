import { useState } from 'react';
import { useForm, type UseFormRegister } from 'react-hook-form';
import type { RsvpQuestion, SiteContent } from '@/lib/schemas';
import { useRsvpSubmit } from '@/hooks/useApi';
import { Wedding1SectionTitle } from '@/templates/wedding1/components/Wedding1SectionTitle';
import { Wedding1SkySection } from '@/templates/wedding1/components/Wedding1SkySection';
import { W1_CONTAINER } from '@/templates/wedding1/theme';
import { cn } from '@/lib/utils';

const RSVP_KEY = 'curwedding_wedding1_rsvp_sent';

type Wedding1RsvpSectionProps = {
  slug: string;
  content: SiteContent;
};

const buildDefaultValues = (questions: RsvpQuestion[]) => {
  const values: Record<string, string> = {};
  questions.forEach((question) => {
    if ((question.type === 'radio' || question.type === 'select') && question.options?.length) {
      values[question.id] = '';
    } else {
      values[question.id] = '';
    }
  });
  return values;
};

const wedding1DefaultQuestions = (): RsvpQuestion[] => [
  {
    id: 'fullName',
    label: 'Ваше имя и фамилия',
    type: 'text',
    required: true,
  },
  {
    id: 'attendance',
    label: 'Сможете присутствовать?',
    type: 'radio',
    required: true,
    options: ['С удовольствием!', 'К сожалению, не получится'],
  },
  {
    id: 'drinks',
    label: 'Что предпочитаете из напитков?',
    type: 'select',
    required: false,
    options: ['Вино', 'Игристое', 'Водка', 'Виски', 'Коньяк', 'Б/а напитки'],
  },
  {
    id: 'music',
    label: 'Какую музыку предпочитаете?',
    type: 'text',
    required: false,
  },
];

const toSentenceCaseRu = (value: string) => {
  const trimmed = value.trim();
  if (!trimmed) return trimmed;
  return trimmed.charAt(0).toLocaleUpperCase('ru-RU') + trimmed.slice(1).toLocaleLowerCase('ru-RU');
};

const Wedding1FieldLabel = ({ children, htmlFor }: { children: string; htmlFor?: string }) => (
  <label htmlFor={htmlFor} className="mb-3 block font-w1-heading text-2xl text-black">
    {children}
  </label>
);

const Wedding1Input = ({
  id,
  error,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { error?: string }) => (
  <div>
    <input
      id={id}
      className={cn(
        'h-14 w-full rounded-[12px] border border-black/15 bg-white px-5 font-w1-body text-base text-black',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-w1-accent/40'
      )}
      aria-invalid={!!error}
      {...props}
    />
    {error && <p className="mt-2 font-w1-body text-sm text-red-600">{error}</p>}
  </div>
);

const Wedding1RadioGroup = ({
  name,
  options,
  register,
  error,
  label,
}: {
  name: string;
  options: string[];
  register: UseFormRegister<Record<string, string>>;
  error?: string;
  label: string;
}) => (
  <fieldset>
    <legend className="mb-4 font-w1-heading text-2xl leading-snug text-black">{label}</legend>
    <div className="space-y-4" role="radiogroup" aria-label={label}>
      {options.map((option) => {
        const optionLabel = toSentenceCaseRu(option);
        return (
          <label
            key={option}
            className="flex cursor-pointer items-start gap-3 font-w1-body text-lg normal-case text-black"
          >
            <input
              type="radio"
              value={optionLabel}
              className="mt-1 size-5 shrink-0 appearance-none rounded-full border-2 border-black/50 bg-white checked:border-black checked:bg-black checked:ring-2 checked:ring-w1-sky checked:ring-inset"
              {...register(name, { required: 'Выберите вариант' })}
            />
            <span className="normal-case">{optionLabel}</span>
          </label>
        );
      })}
    </div>
    {error && <p className="mt-2 font-w1-body text-sm text-red-600">{error}</p>}
  </fieldset>
);

export const Wedding1RsvpSection = ({ slug, content }: Wedding1RsvpSectionProps) => {
  const storageKey = `${RSVP_KEY}_${slug}`;
  const [sent, setSent] = useState(() => localStorage.getItem(storageKey) === 'true');
  const mutation = useRsvpSubmit(slug);

  const questions = (
    content.rsvpQuestions?.length > 0 ? content.rsvpQuestions : wedding1DefaultQuestions()
  ).filter(
    (question) =>
      question.id !== 'giftWishes' &&
      !question.label.toLowerCase().includes('пожелан')
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Record<string, string>>({
    defaultValues: buildDefaultValues(questions),
  });

  const onSubmit = async (data: Record<string, string>) => {
    await mutation.mutateAsync({ answers: data });
    localStorage.setItem(storageKey, 'true');
    setSent(true);
  };

  if (sent) {
    return (
      <Wedding1SkySection waveTop showGarlandBottom>
        <div className={cn(W1_CONTAINER, 'px-6 py-16 text-center')}>
          <Wedding1SectionTitle accent ornament className="mb-6">
            Спасибо!
          </Wedding1SectionTitle>
          <p className="font-w1-body text-lg text-black/75">
            Мы получили ваш ответ и с нетерпением ждём встречи.
          </p>
        </div>
      </Wedding1SkySection>
    );
  }

  return (
    <Wedding1SkySection waveTop showGarlandBottom>
      <div className={cn(W1_CONTAINER, 'px-6 pb-12 pt-12')}>
        <Wedding1SectionTitle accent ornament className="mb-4">
          {content.classicLayout.formLabel}
        </Wedding1SectionTitle>

        <p className="mx-auto mb-10 max-w-[340px] text-center font-w1-body text-lg leading-relaxed text-black/80">
          Будем благодарны, если вы подтвердите своё присутствие заранее
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-[370px] space-y-8">
          {questions.map((question) => {
            const error = errors[question.id]?.message as string | undefined;

            if (question.type === 'radio') {
              return (
                <Wedding1RadioGroup
                  key={question.id}
                  name={question.id}
                  options={question.options || []}
                  register={register}
                  error={error}
                  label={question.label}
                />
              );
            }

            if (question.type === 'select') {
              return (
                <div key={question.id}>
                  <Wedding1FieldLabel htmlFor={question.id}>{question.label}</Wedding1FieldLabel>
                  <select
                    id={question.id}
                    className="h-14 w-full rounded-[12px] border border-black/15 bg-white px-5 font-w1-body text-base text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-w1-accent/40"
                    {...register(question.id)}
                    aria-invalid={!!error}
                  >
                    <option value="">Выберите вариант</option>
                    {(question.options || []).map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {error && <p className="mt-2 font-w1-body text-sm text-red-600">{error}</p>}
                </div>
              );
            }

            if (question.type === 'textarea') {
              return (
                <div key={question.id}>
                  <Wedding1FieldLabel htmlFor={question.id}>{question.label}</Wedding1FieldLabel>
                  <textarea
                    id={question.id}
                    rows={3}
                    className="w-full rounded-[12px] border border-black/15 bg-white px-5 py-4 font-w1-body text-base text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-w1-accent/40"
                    {...register(question.id, {
                      required: question.required ? 'Обязательное поле' : false,
                    })}
                    aria-invalid={!!error}
                  />
                  {error && <p className="mt-2 font-w1-body text-sm text-red-600">{error}</p>}
                </div>
              );
            }

            return (
              <div key={question.id}>
                <Wedding1FieldLabel htmlFor={question.id}>{question.label}</Wedding1FieldLabel>
                <Wedding1Input
                  id={question.id}
                  error={error}
                  placeholder={question.id === 'music' ? 'Ваша любимая музыка или группа' : undefined}
                  {...register(question.id, {
                    required: question.required ? 'Обязательное поле' : false,
                  })}
                />
              </div>
            );
          })}

          {mutation.isError && (
            <p className="font-w1-body text-sm text-red-600">
              {(mutation.error as Error).message}
            </p>
          )}

          <div className="flex justify-center pt-2">
            <button
              type="submit"
              disabled={mutation.isPending}
              className="inline-flex h-14 min-w-[150px] items-center justify-center rounded-[12px] border border-white/80 bg-white px-8 font-w1-heading text-xl text-black shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 disabled:opacity-60"
              aria-label="Отправить анкету"
            >
              {mutation.isPending ? 'Отправка...' : 'Отправить'}
            </button>
          </div>
        </form>
      </div>
    </Wedding1SkySection>
  );
};
