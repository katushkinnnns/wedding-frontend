import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { rsvpSchema, type RsvpInput } from '@/lib/schemas';
import { useRsvpSubmit } from '@/hooks/useApi';
import { FadeIn } from '@/components/FadeIn';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

const RSVP_KEY = 'curwedding_rsvp_sent';

type RsvpSectionProps = {
  slug: string;
  giftWishesHint: string;
};

export const RsvpSection = ({ slug, giftWishesHint }: RsvpSectionProps) => {
  const [sent, setSent] = useState(() => localStorage.getItem(`${RSVP_KEY}_${slug}`) === 'true');
  const mutation = useRsvpSubmit(slug);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RsvpInput>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: { attendance: 'yes' },
  });

  const onSubmit = async (data: RsvpInput) => {
    await mutation.mutateAsync(data);
    localStorage.setItem(`${RSVP_KEY}_${slug}`, 'true');
    setSent(true);
  };

  if (sent) {
    return (
      <section className="px-6 py-20 max-w-lg mx-auto text-center">
        <FadeIn>
          <h2 className="font-heading text-3xl mb-4">Спасибо!</h2>
          <p className="text-charcoal/70">Ваш ответ сохранён. Ждём встречи!</p>
        </FadeIn>
      </section>
    );
  }

  return (
    <section className="px-6 py-20 max-w-lg mx-auto">
      <FadeIn>
        <h2 className="font-heading text-3xl text-center mb-10">Анкета гостя</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <Label htmlFor="firstName">Имя</Label>
            <Input id="firstName" {...register('firstName')} aria-invalid={!!errors.firstName} />
            {errors.firstName && <p className="text-red-600 text-sm mt-1">{errors.firstName.message}</p>}
          </div>
          <div>
            <Label htmlFor="lastName">Фамилия</Label>
            <Input id="lastName" {...register('lastName')} aria-invalid={!!errors.lastName} />
            {errors.lastName && <p className="text-red-600 text-sm mt-1">{errors.lastName.message}</p>}
          </div>
          <fieldset>
            <legend className="text-sm font-medium mb-3">Вы придёте?</legend>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" value="yes" {...register('attendance')} className="accent-brown" />
                Приду
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" value="no" {...register('attendance')} className="accent-brown" />
                Не приду
              </label>
            </div>
            {errors.attendance && <p className="text-red-600 text-sm mt-1">{errors.attendance.message}</p>}
          </fieldset>
          <div>
            <Label htmlFor="giftWishes">Пожелания по подаркам</Label>
            <p className="text-xs text-charcoal/50 mb-2">{giftWishesHint}</p>
            <Textarea id="giftWishes" {...register('giftWishes')} rows={3} />
          </div>
          {mutation.isError && (
            <p className="text-red-600 text-sm">{(mutation.error as Error).message}</p>
          )}
          <Button type="submit" className="w-full" disabled={mutation.isPending}>
            {mutation.isPending ? 'Отправка...' : 'Отправить'}
          </Button>
        </form>
      </FadeIn>
    </section>
  );
};
