import { X, Lock, Sparkles, MessageSquare } from 'lucide-react';
import { THEMES } from '../store/treeConfig';
import { LIMITS } from '../store/membership';

export default function CustomizePanel({
  open,
  onClose,
  tree,
  user,
  theme,
  lang,
  onSetTheme,
  onUpdateTree,
  onOpenMembership,
}) {
  if (!open) return null;

  const t = lang === 'es'
    ? {
        title: 'Personaliza tu árbol',
        themes: 'Temas',
        message: 'Mensaje',
        messagePh: 'Escribe un deseo o dedicatoria…',
        free: 'Incluido',
        premium: 'Atelier',
        membership: 'Ver Atelier',
        intensity: 'Intensidad de luces',
        intensityHint: 'El brillo alto es de Atelier.',
        save: 'Guardar y cerrar',
        premiumHint: 'Los temas con candado pertenecen a Atelier.',
      }
    : {
        title: 'Customize your tree',
        themes: 'Themes',
        message: 'Message',
        messagePh: 'Write a wish or dedication…',
        free: 'Included',
        premium: 'Atelier',
        membership: 'See Atelier',
        intensity: 'Light intensity',
        intensityHint: 'The brighter range belongs to Atelier.',
        save: 'Save & close',
        premiumHint: 'Locked themes belong to Atelier.',
      };

  const limits = user.isPremium ? LIMITS.atelier : LIMITS.lumen;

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
                      if (isLocked) {
                        onOpenMembership();
                        return;
                      }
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
                onUpdateTree({ message: e.target.value.slice(0, limits.message) })
              }
              placeholder={t.messagePh}
              rows={2}
              className="w-full resize-none rounded-2xl border border-forest/15 bg-white/80 px-4 py-3 text-sm text-forest outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20"
            />
            <p className="mt-1 text-right text-xs text-forest/40">
              {tree.message.length}/{limits.message}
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
              max={limits.intensity}
              step={0.05}
              value={Math.min(tree.lightIntensity, limits.intensity)}
              onChange={(e) =>
                onUpdateTree({ lightIntensity: parseFloat(e.target.value) })
              }
              className="w-full accent-forest"
            />
            {!user.isPremium && (
              <p className="mt-2 text-xs text-forest/50">{t.intensityHint}</p>
            )}
          </section>

          {/* Premium CTA */}
          {!user.isPremium && (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-forest/10 bg-white/70 px-4 py-3">
              <p className="text-sm text-forest/75">{t.premiumHint}</p>
              <button
                type="button"
                onClick={onOpenMembership}
                className="shrink-0 rounded-full bg-forest px-4 py-2 text-xs font-medium text-cream"
              >
                {t.membership}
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
