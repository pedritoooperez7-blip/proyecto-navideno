import { useState } from 'react';
import { Gift, Share2, Sparkles } from 'lucide-react';
import Scene from './Scene';
import FallbackTree from './FallbackTree';
import GiftPanel from './GiftPanel';

export default function SharedView({
  t,
  lang,
  theme,
  tree,
  hasWebGL,
  userStars,
  onSpendStars,
  onCreateOwn,
}) {
  const [giftOpen, setGiftOpen] = useState(false);
  const [gifts, setGifts] = useState([]);
  const [copied, setCopied] = useState(false);

  const handleSendGift = ({ from, note, stars }) => {
    const ok = onSpendStars(stars);
    if (!ok) return;

    setGifts((prev) => [
      {
        id: Date.now(),
        from,
        note,
        stars,
        at: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback silencioso
    }
  };

  return (
    <div className="flex flex-1 flex-col items-center text-center">
      <section className="mt-6 sm:mt-10">
        <p className="font-sans text-xs uppercase tracking-[0.3em] text-[#8a6a2f]">
          {lang === 'es' ? 'Te han compartido un árbol' : 'Someone shared a tree with you'}
        </p>
        <h1 className="mt-3 font-serif text-3xl font-light sm:text-5xl">
          {lang === 'es' ? 'Un árbol especial' : 'A special tree'}
        </h1>

        {tree.message && (
          <p className="mx-auto mt-4 max-w-md rounded-2xl bg-white/60 px-5 py-3 text-base italic text-forest/80">
            “{tree.message}”
          </p>
        )}
      </section>

      <div className="mt-4 w-full max-w-xl">
        {hasWebGL ? (
          <Scene
            t={t}
            theme={theme}
            lightIntensity={tree.lightIntensity}
            ornamentDensity={tree.ornamentDensity}
            starStyle={tree.starStyle}
          />
        ) : (
          <FallbackTree t={t} />
        )}
        {tree.showWatermark !== false && (
          <p className="mt-1 font-sans text-xs uppercase tracking-[0.28em] text-forest/35">
            Navidad Lumen
          </p>
        )}
      </div>

      {/* Acciones */}
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => setGiftOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-cream shadow-lg shadow-forest/20 transition hover:-translate-y-0.5 hover:bg-[#173b2c]"
        >
          <Gift size={17} />
          {lang === 'es' ? 'Dejar un regalo' : 'Leave a gift'}
        </button>

        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white/70 px-5 py-3 text-sm text-forest transition hover:bg-white"
        >
          <Share2 size={16} />
          {copied
            ? lang === 'es'
              ? 'Enlace copiado'
              : 'Link copied'
            : lang === 'es'
              ? 'Copiar enlace'
              : 'Copy link'}
        </button>

        <button
          type="button"
          onClick={onCreateOwn}
          className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white/70 px-5 py-3 text-sm text-forest transition hover:bg-white"
        >
          <Sparkles size={16} />
          {lang === 'es' ? 'Crear el mío' : 'Create mine'}
        </button>
      </div>

      {/* Lista de regalos recibidos (en esta sesión) */}
      {gifts.length > 0 && (
        <div className="mt-8 w-full max-w-md space-y-3 text-left">
          <h3 className="text-sm font-medium uppercase tracking-wider text-forest/50">
            {lang === 'es' ? 'Regalos recibidos' : 'Gifts received'}
          </h3>
          {gifts.map((g) => (
            <div
              key={g.id}
              className="rounded-2xl bg-white/70 px-4 py-3 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="font-medium text-forest">{g.from}</span>
                <span className="flex items-center gap-1 text-sm text-gold">
                  <StarIcon /> {g.stars}
                </span>
              </div>
              {g.note && (
                <p className="mt-1 text-sm italic text-forest/70">“{g.note}”</p>
              )}
            </div>
          ))}
        </div>
      )}

      <GiftPanel
        open={giftOpen}
        onClose={() => setGiftOpen(false)}
        lang={lang}
        userStars={userStars}
        onSendGift={handleSendGift}
      />
    </div>
  );
}

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-gold">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}
