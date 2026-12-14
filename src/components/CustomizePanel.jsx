import { X, Lock, Star, Sparkles, MessageSquare } from 'lucide-react';
import { THEMES } from '../store/treeConfig';

export default function CustomizePanel({
  open,
  onClose,
  tree,
  user,
  theme,
  lang,
  onSetTheme,
  onUpdateTree,
  onBuyStars,
  onUnlockPremium,
}) {
  if (!open) return null;

  const t = lang === 'es'
    ? {
        title: 'Personaliza tu árbol',
        themes: 'Temas',
        message: 'Mensaje',
        messagePh: 'Escribe un deseo o dedicatoria…',
        free: 'Gratis',
        premium: 'Premium',
        unlock: 'Desbloquear Premium',
        stars: 'Estrellas',
        buyStars: 'Comprar estrellas',
        intensity: 'Intensidad de luces',
        save: 'Guardar y cerrar',
        premiumHint: 'Las opciones con candado requieren Premium o estrellas.',
      }
    : {
        title: 'Customize your tree',
        themes: 'Themes',
        message: 'Message',
        messagePh: 'Write a wish or dedication…',
        free: 'Free',
        premium: 'Premium',
        unlock: 'Unlock Premium',
        stars: 'Stars',
        buyStars: 'Buy stars',
        intensity: 'Light intensity',
        save: 'Save & close',
        premiumHint: 'Options with a lock require Premium or stars.',
      };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative z-10 w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#faf6ee] shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-forest/10 bg-[#faf6ee]/95 px-5 py-4 backdrop-blur">
          <h2 className="font-serif text-xl font-medium text-forest">{t.title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-forest transition hover:bg-white"
            aria-label="Cerrar"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-6 p-5">
          {/* Saldo de estrellas */}
          <div className="flex items-center justify-between rounded-2xl bg-white/70 px-4 py-3">
            <div className="flex items-center gap-2">
              <Star size={18} className="text-gold fill-gold" />
              <span className="text-sm font-medium text-forest">
                {user.stars} {t.stars}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onBuyStars({ id: 'pack25', stars: 25, price: 2.99 })}
              className="rounded-full bg-forest px-3 py-1.5 text-xs font-medium text-cream transition hover:bg-[#173b2c]"
            >
              {t.buyStars}
            </button>
          </div>

          {/* Temas */}
          <section>
            <h3 className="mb-3 text-sm font-medium uppercase tracking-wider text-forest/60">
              {t.themes}
            </h3>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {Object.values(THEMES).map((th) => {
                const isLocked = th.premium && !user.isPremium;
                const isActive = tree.theme === th.id;

                return (
                  <button
                    key={th.id}
                    type="button"
                    onClick={() => {
                      if (isLocked) return;
                      onSetTheme(th.id);
                    }}
                    className={`relative flex flex-col items-center gap-2 rounded-2xl border p-3 text-center transition ${
                      isActive
                        ? 'border-gold bg-white shadow-md'
                        : 'border-forest/10 bg-white/50 hover:border-forest/25'
                    } ${isLocked ? 'opacity-70' : ''}`}
                  >
                    <div
                      className="h-10 w-10 rounded-full"
                      style={{ backgroundColor: th.treeColor }}
                    />
                    <span className="text-xs font-medium text-forest">
                      {th.name[lang] || th.name.es}
                    </span>

                    {th.premium && (
                      <span className="absolute right-2 top-2">
                        {user.isPremium ? (
                          <Sparkles size={12} className="text-gold" />
                        ) : (
                          <Lock size={12} className="text-forest/50" />
                        )}
                      </span>
                    )}

                    {!th.premium && (
                      <span className="text-[10px] text-forest/50">{t.free}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Mensaje */}
          <section>
            <h3 className="mb-2 flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-forest/60">
              <MessageSquare size={14} />
              {t.message}
            </h3>
            <textarea
              value={tree.message}
              onChange={(e) =>
                onUpdateTree({ message: e.target.value.slice(0, 80) })
              }
              placeholder={t.messagePh}
              rows={2}
              className="w-full resize-none rounded-2xl border border-forest/15 bg-white/80 px-4 py-3 text-sm text-forest outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20"
            />
            <p className="mt-1 text-right text-xs text-forest/40">
              {tree.message.length}/80
            </p>
          </section>

          {/* Intensidad de luces */}
          <section>
            <h3 className="mb-2 text-sm font-medium uppercase tracking-wider text-forest/60">
              {t.intensity}
            </h3>
            <input
              type="range"
              min={0.4}
              max={1.8}
              step={0.1}
              value={tree.lightIntensity}
              onChange={(e) =>
                onUpdateTree({ lightIntensity: parseFloat(e.target.value) })
              }
              className="w-full accent-forest"
            />
          </section>

          {/* Premium CTA */}
          {!user.isPremium && (
            <div className="rounded-2xl border border-gold/30 bg-gradient-to-br from-[#fff8e7] to-[#f5e6c8] p-4">
              <p className="mb-3 text-sm text-forest/80">{t.premiumHint}</p>
              <button
                type="button"
                onClick={onUnlockPremium}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-4 py-2.5 text-sm font-medium text-cream transition hover:bg-[#173b2c]"
              >
                <Lock size={14} />
                {t.unlock}
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-full bg-forest py-3.5 text-sm font-medium text-cream transition hover:bg-[#173b2c]"
          >
            {t.save}
          </button>
        </div>
      </div>
    </div>
  );
}
