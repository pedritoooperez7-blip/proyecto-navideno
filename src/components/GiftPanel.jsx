import { useState } from 'react';
import { Gift, Star, Send, X } from 'lucide-react';

export default function GiftPanel({
  open,
  onClose,
  lang,
  userStars,
  onSendGift,
}) {
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [starsToGift, setStarsToGift] = useState(5);
  const [sent, setSent] = useState(false);

  if (!open) return null;

  const t =
    lang === 'es'
      ? {
          title: 'Deja un regalo',
          name: 'Tu nombre',
          namePh: 'Ej. María',
          note: 'Nota',
          notePh: 'Escribe algo bonito…',
          stars: 'Estrellas a regalar',
          send: 'Enviar regalo',
          success: 'Tu regalo se ha enviado 🎁',
          notEnough: 'No tienes suficientes estrellas',
          close: 'Cerrar',
        }
      : {
          title: 'Leave a gift',
          name: 'Your name',
          namePh: 'e.g. Maria',
          note: 'Note',
          notePh: 'Write something nice…',
          stars: 'Stars to gift',
          send: 'Send gift',
          success: 'Your gift has been sent 🎁',
          notEnough: 'Not enough stars',
          close: 'Close',
        };

  const canSend = name.trim().length > 0 && starsToGift > 0 && userStars >= starsToGift;

  const handleSend = () => {
    if (!canSend) return;
    onSendGift({
      from: name.trim(),
      note: note.trim(),
      stars: starsToGift,
    });
    setSent(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      <div className="relative z-10 w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#faf6ee] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-forest/10 bg-[#faf6ee]/95 px-5 py-4 backdrop-blur">
          <h2 className="flex items-center gap-2 font-serif text-xl font-medium text-forest">
            <Gift size={20} />
            {t.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-forest"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-5 p-5">
          {sent ? (
            <div className="py-8 text-center">
              <p className="text-lg text-forest">{t.success}</p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full bg-forest px-6 py-2.5 text-sm font-medium text-cream"
              >
                {t.close}
              </button>
            </div>
          ) : (
            <>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-forest/70">
                  {t.name}
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value.slice(0, 40))}
                  placeholder={t.namePh}
                  className="w-full rounded-2xl border border-forest/15 bg-white/80 px-4 py-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-forest/70">
                  {t.note}
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value.slice(0, 120))}
                  placeholder={t.notePh}
                  rows={3}
                  className="w-full resize-none rounded-2xl border border-forest/15 bg-white/80 px-4 py-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                />
              </div>

              <div>
                <label className="mb-2 flex items-center justify-between text-sm font-medium text-forest/70">
                  <span className="flex items-center gap-1.5">
                    <Star size={14} className="fill-gold text-gold" />
                    {t.stars}
                  </span>
                  <span className="text-forest">{starsToGift}</span>
                </label>
                <input
                  type="range"
                  min={1}
                  max={Math.min(50, userStars || 1)}
                  value={starsToGift}
                  onChange={(e) => setStarsToGift(Number(e.target.value))}
                  className="w-full accent-forest"
                />
                <p className="mt-1 text-xs text-forest/50">
                  {lang === 'es'
                    ? `Tienes ${userStars} estrellas`
                    : `You have ${userStars} stars`}
                </p>
              </div>

              <button
                type="button"
                disabled={!canSend}
                onClick={handleSend}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-forest py-3.5 text-sm font-medium text-cream transition enabled:hover:bg-[#173b2c] disabled:opacity-40"
              >
                <Send size={16} />
                {t.send}
              </button>

              {userStars < starsToGift && (
                <p className="text-center text-sm text-red-700/80">{t.notEnough}</p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
