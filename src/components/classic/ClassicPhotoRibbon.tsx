type ClassicPhotoRibbonProps = {
  photoUrls: string[];
};

export const ClassicPhotoRibbon = ({ photoUrls }: ClassicPhotoRibbonProps) => {
  const visiblePhotos = photoUrls.slice(0, 3);
  if (!visiblePhotos.length) return null;

  return (
    <div className="mx-auto grid max-w-3xl grid-cols-3 gap-3 px-6 py-8 md:gap-4">
      {visiblePhotos.map((photoUrl, index) => (
        <div
          key={photoUrl}
          className="overflow-hidden rounded-2xl border border-[#a9c6e5]/75 bg-white/70 p-1 shadow-[0_10px_24px_rgba(92,128,166,0.16)]"
        >
          <img
            src={photoUrl}
            alt=""
            className="h-24 w-full rounded-xl object-cover md:h-32"
            loading={index === 0 ? 'eager' : 'lazy'}
          />
        </div>
      ))}
    </div>
  );
};
