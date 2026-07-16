import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useForm, type UseFormRegister } from 'react-hook-form';
import type { RsvpQuestion, SiteContent } from '@/lib/schemas';
import { useRsvpSubmit } from '@/hooks/useApi';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { EVE_ASSETS } from '@/templates/evening/assets';
import { EveningRedSection } from '@/templates/evening/components/EveningRedSection';
import { EveningSectionTitle } from '@/templates/evening/components/EveningSectionTitle';
import { EVE_CONTAINER } from '@/templates/evening/theme';
import { cn } from '@/lib/utils';

const RSVP_KEY = 'curwedding_evening_rsvp_sent';
const GUEST_NAME_ID = 'guestName';

type EveningRsvpSectionProps = {
  slug: string;
  content: SiteContent;
};

/** Как текст под заголовком анкеты */
const FIELD_TEXT = 'font-eve-body text-lg leading-relaxed';

/** Светлые поля: тёмный текст хорошо читается на cream-фоне */
const FIELD_LIGHT = cn(
  'border border-[#e4d5c0] bg-white text-[#0a0a0a] caret-[#0a0a0a]',
  'placeholder:text-[#0a0a0a]/45',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/55',
  '[&:-webkit-autofill]:[-webkit-text-fill-color:#0a0a0a]',
  '[&:-webkit-autofill]:[box-shadow:0_0_0_1000px_#ffffff_inset]'
);

const eveningDefaultQuestions = (): RsvpQuestion[] => [
  {
    id: 'firstName',
    label: 'Имя',
    type: 'text',
    required: true,
  },
  {
    id: 'lastName',
    label: 'Фамилия',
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
    options: ['Вино белое', 'Вино красное', 'Водка', 'Виски', 'Коньяк', 'Б/а напитки'],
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

const FieldLabel = ({ children, htmlFor }: { children: string; htmlFor?: string }) => (
  <label
    htmlFor={htmlFor}
    className="mb-3 block font-eve-body text-[clamp(1.15rem,3.5vw,1.4rem)] !text-white"
  >
    {children}
  </label>
);

const EveningInput = ({
  id,
  error,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { error?: string }) => (
  <div className="min-w-0 w-full">
    <input
      id={id}
      className={cn('h-14 w-full rounded-xl px-4', FIELD_TEXT, FIELD_LIGHT, className)}
      aria-invalid={!!error}
      {...props}
    />
    {error && <p className="mt-2 font-eve-body text-sm text-red-200">{error}</p>}
  </div>
);

const EveningRadioGroup = ({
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
    <legend className="mb-4 font-eve-body text-[clamp(1.15rem,3.5vw,1.4rem)] leading-snug !text-white">
      {label}
    </legend>
    <div className="space-y-3" role="radiogroup" aria-label={label}>
      {options.map((option) => {
        const optionLabel = toSentenceCaseRu(option);
        return (
          <label
            key={option}
            className={cn(
              'flex cursor-pointer items-center gap-3 rounded-xl px-4 py-3 normal-case',
              FIELD_TEXT,
              FIELD_LIGHT,
            )}
          >
            <input
              type="radio"
              value={optionLabel}
              className="size-5 shrink-0 appearance-none rounded-full border-2 border-[#c4b09a] bg-white checked:border-[#8b7355] checked:bg-[#8b7355] checked:shadow-[inset_0_0_0_3px_#ffffff]"
              {...register(name, { required: 'Выберите вариант' })}
            />
            <span className="normal-case text-[#0a0a0a]">{optionLabel}</span>
          </label>
        );
      })}
    </div>
    {error && <p className="mt-2 font-eve-body text-sm text-red-200">{error}</p>}
  </fieldset>
);

const splitGuestName = (fullName: string) => {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { firstName: '', lastName: '' };
  if (parts.length === 1) return { firstName: parts[0], lastName: parts[0] };
  return { firstName: parts[0], lastName: parts.slice(1).join(' ') };
};

export const EveningRsvpSection = ({ slug, content }: EveningRsvpSectionProps) => {
  const storageKey = `${RSVP_KEY}_${slug}`;
  const [sent, setSent] = useState(() => localStorage.getItem(storageKey) === 'true');
  const mutation = useRsvpSubmit(slug);
  const prefersReducedMotion = usePrefersReducedMotion();
  const animateFlower = !prefersReducedMotion;

  const sourceQuestions = (
    content.rsvpQuestions?.length > 0 ? content.rsvpQuestions : eveningDefaultQuestions()
  ).filter(
    (question) =>
      question.id !== 'giftWishes' && !question.label.toLowerCase().includes('пожелан')
  );

  const hasNamePair = sourceQuestions.some((q) => q.id === 'firstName') &&
    sourceQuestions.some((q) => q.id === 'lastName');

  const formQuestions = useMemo(() => {
    if (!hasNamePair) return sourceQuestions;
    const withoutNames = sourceQuestions.filter(
      (q) => q.id !== 'firstName' && q.id !== 'lastName'
    );
    return [
      {
        id: GUEST_NAME_ID,
        label: 'Имя и фамилия',
        type: 'text' as const,
        required: true,
      },
      ...withoutNames,
    ];
  }, [hasNamePair, sourceQuestions]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Record<string, string>>({
    defaultValues: Object.fromEntries(formQuestions.map((q) => [q.id, ''])),
  });

  const onSubmit = async (data: Record<string, string>) => {
    const answers: Record<string, string> = { ...data };

    if (hasNamePair && data[GUEST_NAME_ID] !== undefined) {
      const { firstName, lastName } = splitGuestName(data[GUEST_NAME_ID] || '');
      answers.firstName = firstName;
      answers.lastName = lastName;
      delete answers[GUEST_NAME_ID];
    }

    await mutation.mutateAsync({ answers });
    localStorage.setItem(storageKey, 'true');
    setSent(true);
  };

  if (sent) {
    return (
      <EveningRedSection tornTop tornBottom="convex">
        <div className={cn(EVE_CONTAINER, 'px-6 pb-16 pt-12 text-center')}>
          <EveningSectionTitle className="mb-6">Спасибо!</EveningSectionTitle>
          <p className="font-eve-body text-lg text-white/90">
            Мы получили ваш ответ и с нетерпением ждём встречи.
          </p>
        </div>
      </EveningRedSection>
    );
  }

  const formTitle = (content.classicLayout.formLabel || 'АНКЕТА').toUpperCase();

  return (
    <EveningRedSection tornTop tornBottom="convex">
      <div className={cn(EVE_CONTAINER, 'relative overflow-visible px-6 pb-16 pt-12')}>
        <motion.img
          src={`${EVE_ASSETS.rsvpRanunculus}?v=1`}
          alt=""
          aria-hidden
          draggable={false}
          initial={animateFlower ? { opacity: 0 } : false}
          whileInView={animateFlower ? { opacity: 0.95 } : undefined}
          viewport={{ once: true, amount: 0.2 }}
          transition={
            animateFlower
              ? { duration: 1.4, delay: 0.65, ease: [0.22, 0.61, 0.36, 1] }
              : { duration: 0 }
          }
          className="pointer-events-none absolute left-0 top-[-4%] z-0 origin-[12%_100%] h-[min(48%,18rem)] w-auto max-w-[28%] -translate-x-[28%] rotate-[14deg] select-none object-contain object-left opacity-90 sm:top-[-9%] sm:h-[min(68%,28rem)] sm:max-w-[46%] sm:-translate-x-[56%] sm:rotate-[20deg]"
        />

        <div className="relative z-10">
          <EveningSectionTitle className="mb-4">{formTitle}</EveningSectionTitle>

          <p className="mx-auto mb-10 max-w-[340px] text-center font-eve-body text-lg leading-relaxed !text-white/90">
            Пожалуйста, подтвердите своё присутствие заранее
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-[370px] space-y-8">
            {formQuestions.map((question) => {
              const error = errors[question.id]?.message as string | undefined;

              if (question.type === 'radio') {
                return (
                  <EveningRadioGroup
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
                    <FieldLabel htmlFor={question.id}>{question.label}</FieldLabel>
                    <select
                      id={question.id}
                      className={cn('h-14 w-full rounded-xl px-4', FIELD_TEXT, FIELD_LIGHT)}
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
                    {error && <p className="mt-2 font-eve-body text-sm text-red-200">{error}</p>}
                  </div>
                );
              }

              if (question.type === 'textarea') {
                return (
                  <div key={question.id}>
                    <FieldLabel htmlFor={question.id}>{question.label}</FieldLabel>
                    <textarea
                      id={question.id}
                      rows={3}
                      className={cn('w-full rounded-xl px-4 py-4', FIELD_TEXT, FIELD_LIGHT)}
                      {...register(question.id, {
                        required: question.required ? 'Обязательное поле' : false,
                      })}
                      aria-invalid={!!error}
                    />
                    {error && <p className="mt-2 font-eve-body text-sm text-red-200">{error}</p>}
                  </div>
                );
              }

              return (
                <div key={question.id}>
                  <FieldLabel htmlFor={question.id}>{question.label}</FieldLabel>
                  <EveningInput
                    id={question.id}
                    error={error}
                    placeholder={
                      question.id === GUEST_NAME_ID
                        ? 'Имя Фамилия'
                        : question.id === 'music'
                          ? 'Ваша любимая музыка или группа'
                          : undefined
                    }
                    {...register(question.id, {
                      required: question.required ? 'Обязательное поле' : false,
                    })}
                  />
                </div>
              );
            })}

            {mutation.isError && (
              <p className="font-eve-body text-sm text-red-200">
                {(mutation.error as Error).message}
              </p>
            )}

            <div className="flex justify-center pt-2">
              <button
                type="submit"
                disabled={mutation.isPending}
                className={cn(
                  'inline-flex h-14 min-w-[155px] items-center justify-center rounded-xl px-8 transition-opacity',
                  'hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/55 disabled:opacity-60',
                  FIELD_TEXT,
                  FIELD_LIGHT,
                )}
                aria-label="Отправить анкету"
              >
                {mutation.isPending ? 'Отправка...' : 'Отправить'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </EveningRedSection>
  );
};
