/** Мгновенный тёмный экран — без анимации прогресса, чтобы не создавать ощущение ожидания */
export const InvitationLoader = () => (
  <div
    className="fixed inset-0 z-[200] bg-[#0a0a0a]"
    aria-busy="true"
    aria-label="Загрузка приглашения"
  />
);
