import { CircleHelp, Gift, Volume2, VolumeX } from 'lucide-react';

const iconBtn =
  'flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 bg-white/60 text-forest transition hover:border-gold hover:bg-white hover:text-[#8a6a2f] active:scale-95';

export default function Header({
  t,
  lang,
  onToggleLang,
  sound,
  onToggleSound,
  helpOpen,
  onToggleHelp,
  helpText,
  plan = 'lumen',
  onOpenMembership,
}) {
  return (
    <header className="pt-5 sm:pt-7">
      <div className="flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-serif text-xl font-medium">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest text-cream">
            <Gift size={18} aria-hidden="true" />
          </span>
          {t.brand}
        </a>

        <nav aria-label="Controles" className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenMembership}
            className="flex h-10 items-center rounded-full border border-forest/15 bg-white/60 px-3 font-sans text-xs uppercase tracking-[0.16em] text-forest transition hover:border-gold hover:bg-white"
          >
            {plan === 'atelier' ? 'Atelier' : 'Lumen'}
          </button>

          <button
            type="button"
            onClick={onToggleHelp}
            aria-expanded={helpOpen}
            aria-controls="help-panel"
            aria-label={t.help}
            className={iconBtn}
          >
            <CircleHelp size={18} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            aria-label={t.langLabel}
            className="h-10 rounded-full border border-forest/15 bg-white/60 px-3 text-xs font-medium tracking-wider text-forest transition hover:border-gold hover:bg-white hover:text-[#8a6a2f] active:scale-95"
          >
            {lang === 'es' ? 'EN' : 'ES'}
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={sound}
            aria-label={sound ? t.soundOff : t.soundOn}
            className={iconBtn}
          >
            {sound ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
          </button>
        </nav>
      </div>

      {helpOpen && (
        <p
          id="help-panel"
          className="mt-4 rounded-2xl bg-white/70 p-4 text-left text-sm leading-relaxed text-forest/80 shadow-sm"
        >
          {helpText}
        </p>
      )}
    </header>
  );
}
