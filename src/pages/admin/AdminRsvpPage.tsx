import { Link, useParams } from 'react-router-dom';
import { useRsvpList, useSite } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { getToken } from '@/lib/auth';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const AdminRsvpPage = () => {
  const { id = '' } = useParams();
  const { data: site } = useSite(id);
  const { data: responses, isLoading } = useRsvpList(id);

  const handleExport = () => {
    const token = getToken();
    fetch(`${API_URL}/api/admin/sites/${id}/rsvp/export`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.blob())
      .then((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `rsvp-${site?.slug || id}.csv`;
        a.click();
        URL.revokeObjectURL(url);
      });
  };

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-brown/10 bg-white/50 px-6 py-4 flex items-center justify-between">
        <Button variant="ghost" asChild><Link to="/admin">← Сайты</Link></Button>
        <Button variant="outline" onClick={handleExport}>Экспорт CSV</Button>
      </header>
      <main className="max-w-4xl mx-auto px-6 py-10">
        <h2 className="font-heading text-3xl mb-2">Анкеты гостей</h2>
        <p className="text-charcoal/60 mb-8">{site?.content.coupleNames} — /{site?.slug}</p>
        {isLoading && <p>Загрузка...</p>}
        <div className="space-y-3">
          {responses?.map((r) => (
            <Card key={r.id}>
              <CardHeader className="py-4">
                <CardTitle className="text-lg flex justify-between">
                  <span>{r.firstName} {r.lastName}</span>
                  <span className={`text-sm font-normal ${r.attendance === 'yes' ? 'text-green-700' : 'text-charcoal/50'}`}>
                    {r.attendance === 'yes' ? 'С удовольствием!' : 'К сожалению, не получится'}
                  </span>
                </CardTitle>
              </CardHeader>
              {r.giftWishes && (
                <CardContent className="pt-0 text-sm text-charcoal/70">
                  {r.giftWishes}
                </CardContent>
              )}
              {r.answers && (
                <CardContent className="pt-0 text-sm text-charcoal/60">
                  {Object.entries(r.answers)
                    .filter(([key]) => !['firstName', 'lastName', 'attendance', 'giftWishes'].includes(key))
                    .map(([key, value]) => (
                      <p key={key}>
                        <span className="text-charcoal/40">{key}:</span> {value}
                      </p>
                    ))}
                </CardContent>
              )}
              <CardContent className="pt-0 text-xs text-charcoal/40">
                {format(new Date(r.createdAt), 'd MMMM yyyy, HH:mm', { locale: ru })}
              </CardContent>
            </Card>
          ))}
          {responses?.length === 0 && <p className="text-charcoal/60">Пока нет ответов</p>}
        </div>
      </main>
    </div>
  );
};
