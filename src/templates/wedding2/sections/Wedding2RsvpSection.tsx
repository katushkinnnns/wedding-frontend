import { useState } from 'react';
import { useForm, type UseFormRegister } from 'react-hook-form';
import styled from 'styled-components';
import type { RsvpQuestion, SiteContent } from '@/lib/schemas';
import { useRsvpSubmit } from '@/hooks/useApi';
import {
  Lead,
  Section,
  SectionTitle,
} from '@/templates/wedding2/components/Wedding2Ui';

const RSVP_KEY = 'curwedding_wedding2_rsvp_sent';

type Wedding2RsvpSectionProps = {
  slug: string;
  content: SiteContent;
};

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 360px;
  margin: 0 auto;
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
`;

const Label = styled.label`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.15rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.ink};
`;

const Legend = styled.legend`
  margin-bottom: 0.75rem;
  padding: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.15rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.ink};
`;

const Input = styled.input`
  height: 3.15rem;
  padding: 0 1rem;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.pearl};
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.ink};

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brass};
    outline-offset: 2px;
  }
`;

const Select = styled.select`
  height: 3.15rem;
  padding: 0 1rem;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.pearl};
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.ink};

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brass};
    outline-offset: 2px;
  }
`;

const TextArea = styled.textarea`
  min-height: 6rem;
  padding: 0.85rem 1rem;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.pearl};
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.ink};
  resize: vertical;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brass};
    outline-offset: 2px;
  }
`;

const RadioList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const RadioLabel = styled.label`
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  cursor: pointer;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.95rem;
  font-weight: 300;
  color: ${({ theme }) => theme.colors.ink};
`;

const Radio = styled.input`
  margin-top: 0.2rem;
  width: 1.05rem;
  height: 1.05rem;
  accent-color: ${({ theme }) => theme.colors.moss};
`;

const ErrorText = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.8rem;
  color: #9b2c2c;
`;

const Submit = styled.button`
  align-self: center;
  min-width: 10rem;
  height: 3.15rem;
  margin-top: 0.5rem;
  padding: 0 1.75rem;
  border: 0;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.deep};
  color: ${({ theme }) => theme.colors.pearl};
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.mossDeep};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.brass};
    outline-offset: 3px;
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

const defaultQuestions = (): RsvpQuestion[] => [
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

const buildDefaultValues = (questions: RsvpQuestion[]) => {
  const values: Record<string, string> = {};
  questions.forEach((question) => {
    values[question.id] = '';
  });
  return values;
};

const FieldError = ({ message }: { message?: string }) =>
  message ? <ErrorText role="alert">{message}</ErrorText> : null;

const RadioGroup = ({
  name,
  label,
  options,
  register,
  error,
}: {
  name: string;
  label: string;
  options: string[];
  register: UseFormRegister<Record<string, string>>;
  error?: string;
}) => (
  <fieldset style={{ border: 0, margin: 0, padding: 0 }}>
    <Legend>{label}</Legend>
    <RadioList role="radiogroup" aria-label={label}>
      {options.map((option) => (
        <RadioLabel key={option}>
          <Radio
            type="radio"
            value={option}
            {...register(name, { required: 'Выберите вариант' })}
          />
          <span>{option}</span>
        </RadioLabel>
      ))}
    </RadioList>
    <FieldError message={error} />
  </fieldset>
);

export const Wedding2RsvpSection = ({ slug, content }: Wedding2RsvpSectionProps) => {
  const storageKey = `${RSVP_KEY}_${slug}`;
  const [sent, setSent] = useState(() => localStorage.getItem(storageKey) === 'true');
  const mutation = useRsvpSubmit(slug);

  const questions = (
    content.rsvpQuestions?.length > 0 ? content.rsvpQuestions : defaultQuestions()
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
      <Section $tone="sand" aria-label="Анкета">
        <SectionTitle>Спасибо!</SectionTitle>
        <Lead>Мы получили ваш ответ и с нетерпением ждём встречи.</Lead>
      </Section>
    );
  }

  return (
    <Section $tone="sand" aria-label="Анкета">
      <SectionTitle>{content.classicLayout.formLabel || 'Анкета'}</SectionTitle>
      <Lead>Будем благодарны, если вы подтвердите присутствие заранее</Lead>

      <Form onSubmit={handleSubmit(onSubmit)} noValidate>
        {questions.map((question) => {
          if (question.type === 'radio' && question.options?.length) {
            return (
              <RadioGroup
                key={question.id}
                name={question.id}
                label={question.label}
                options={question.options}
                register={register}
                error={errors[question.id]?.message}
              />
            );
          }

          if (question.type === 'select' && question.options?.length) {
            return (
              <Field key={question.id}>
                <Label htmlFor={question.id}>{question.label}</Label>
                <Select
                  id={question.id}
                  aria-label={question.label}
                  {...register(question.id, {
                    required: question.required ? 'Выберите вариант' : false,
                  })}
                >
                  <option value="">Выберите</option>
                  {question.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </Select>
                <FieldError message={errors[question.id]?.message} />
              </Field>
            );
          }

          if (question.type === 'textarea') {
            return (
              <Field key={question.id}>
                <Label htmlFor={question.id}>{question.label}</Label>
                <TextArea
                  id={question.id}
                  aria-label={question.label}
                  {...register(question.id, {
                    required: question.required ? 'Заполните поле' : false,
                  })}
                />
                <FieldError message={errors[question.id]?.message} />
              </Field>
            );
          }

          return (
            <Field key={question.id}>
              <Label htmlFor={question.id}>{question.label}</Label>
              <Input
                id={question.id}
                type="text"
                aria-label={question.label}
                {...register(question.id, {
                  required: question.required ? 'Заполните поле' : false,
                })}
              />
              <FieldError message={errors[question.id]?.message} />
            </Field>
          );
        })}

        {mutation.isError ? (
          <ErrorText role="alert">Не удалось отправить. Попробуйте ещё раз.</ErrorText>
        ) : null}

        <Submit type="submit" disabled={mutation.isPending} tabIndex={0}>
          {mutation.isPending ? 'Отправка…' : 'Отправить'}
        </Submit>
      </Form>
    </Section>
  );
};
