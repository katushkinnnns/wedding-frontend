import { Link } from 'react-router-dom';
import { useSites } from '@/hooks/useApi';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { SITE_NAME } from '@/config/site';

export const AdminDashboardPage = () => {
  const { data: sites, isLoading } = useSites();
  const { logout } = useAuth();

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-brown/10 bg-white/50 px-6 py-4 flex items-center justify-between">
        <h1 className="font-heading text-2xl">{SITE_NAME}</h1>
        <div className="flex gap-3">
          <Button asChild><Link to="/admin/sites/new">Новый сайт</Link></Button>
          <Button variant="outline" onClick={logout}>Выйти</Button>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-6 py-10">
        <h2 className="font-heading text-3xl mb-8">Мои сайты</h2>
        {isLoading && <p>Загрузка...</p>}
        <div className="grid gap-4">
          {sites?.map((site) => (
            <Card key={site.id}>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>{site.content.coupleNames}</CardTitle>
                  <p className="text-sm text-charcoal/50">/{site.slug}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded ${site.isPublished ? 'bg-green-100 text-green-800' : 'bg-gray-100'}`}>
                  {site.isPublished ? 'Опубликован' : 'Черновик'}
                </span>
              </CardHeader>
              <CardContent className="flex gap-3 flex-wrap">
                <Button variant="outline" size="sm" asChild>
                  <Link to={`/admin/sites/${site.id}/edit`}>Редактировать</Link>
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <Link to={`/${site.slug}`} target="_blank">Открыть</Link>
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <Link to={`/admin/sites/${site.id}/rsvp`}>Анкеты</Link>
                </Button>
                <span className="text-xs text-charcoal/40 self-center ml-auto">
                  {format(new Date(site.updatedAt), 'd MMM yyyy', { locale: ru })}
                </span>
              </CardContent>
            </Card>
          ))}
          {sites?.length === 0 && (
            <p className="text-charcoal/60">Сайтов пока нет. Создайте первый!</p>
          )}
        </div>
      </main>
    </div>
  );
};
