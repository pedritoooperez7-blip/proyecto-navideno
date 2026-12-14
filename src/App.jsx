import { useEffect, useRef, useState } from 'react';
import { KeyRound, Heart, Sparkles } from 'lucide-react';
import Header from './components/Header';
import Scene from './components/Scene';
import FallbackTree from './components/FallbackTree';
import Snow from './components/Snow';
import useWebGL from './hooks/useWebGL';
import { texts } from './i18n';

const primaryBtn =
  'inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-medium tracking-wide text-cream shadow-lg shadow-forest/20 transition duration-300 hover:-translate-y-0.5 hover:bg-[#173b2c] hover:shadow-xl active:translate-y-0 active:scale-[0.98]';

const secondaryBtn =
  'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-forest/80 transition hover:bg-white/60 hover:text-[#8a6a2f] active:scale-95';

export default function App() {
  const [lang, setLang] = useState('es');
  const [sound, setSound] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [codeOpen, setCodeOpen] = useState(false);
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');

  const hasWebGL = useWebGL();
  const t = texts[lang];
  const audioRef = useRef(null);

  // Música opcional: si no existe el archivo, simplemente no suena.
  useEffect(() => {
    const audio = new Audio('/music/villancico.mp3');
    audio.loop = true;
    audio.volume = 0.3;
    audioRef.current = audio;
    return () => audio.pause();
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (sound) {
      audio.play().catch(() => setSound(false));
    } else {
      audio.pause();
    }
  }, [sound]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === 'es' ? 'Navidad Lumen' : 'Navidad Lumen · Christmas';
  }, [lang]);

  const handleCodeSubmit = (e) => {
    e.preventDefault();
    setMessage(code.trim() ? t.codeOk : t.codeEmpty);
  };

  return (
    <div className="relative min-h-dvh overflow-x-hidden">
      <Snow />

      <div className="relative z-10 mx-auto flex min-h-dvh max-w-5xl flex-col px-5 pb-8 sm:px-8">
        <Header
          t={t}
          lang={lang}
          onToggleLang={() => setLang((l) => (l === 'es' ? 'en' : 'es'))}
          sound={sound}
          onToggleSound={() => setSound((s) => !s)}
          helpOpen={helpOpen}
          onToggleHelp={() => setHelpOpen((o) => !o)}
          helpText={t.helpText}
        />

        <main className="flex flex-1 flex-col items-center text-center">
          <section className="mt-6 animate-fadeUp sm:mt-10">
            <p className="font-sans text-xs uppercase tracking-[0.3em] text-[#8a6a2f]">
              {t.kicker}
            </p>
            <h1 className="mt-3 font-serif text-4xl font-light leading-tight sm:text-6xl">
              {t.title}
            </h1>
            <p className="mx-auto mt-4 max-w-md font-sans text-base leading-relaxed text-forest/75">
              {t.subtitle}
            </p>
          </section>

          <div className="mt-6 w-full max-w-xl animate-fadeUp [animation-delay:150ms]">
            {hasWebGL ? <Scene t={t} /> : <FallbackTree t={t} />}
          </div>

          <div className="mt-6 flex w-full flex-col items-center gap-4 animate-fadeUp [animation-delay:300ms]">
            <button type="button" className={primaryBtn}>
              <Sparkles size={18} aria-hidden="true" />
              {t.cta}
            </button>

            <div className="flex flex-wrap justify-center gap-2">
              <button
                type="button"
                className={secondaryBtn}
                aria-expanded={codeOpen}
                aria-controls="access-code"
                onClick={() => setCodeOpen((o) => !o)}
              >
                <KeyRound size={16} aria-hidden="true" />
                {t.code}
              </button>

              {/* Sustituye la URL por tu enlace real de donación */}
              <a
                href="https://example.com/donar"
                target="_blank"
                rel="noreferrer"
                className={secondaryBtn}
              >
                <Heart size={16} aria-hidden="true" />
                {t.donate}
              </a>
            </div>

            {codeOpen && (
              <form
                id="access-code"
                onSubmit={handleCodeSubmit}
                className="flex w-full max-w-sm gap-2"
              >
                <label htmlFor="code" className="sr-only">
                  {t.codePh}
                </label>
                <input
                  id="code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder={t.codePh}
                  autoComplete="off"
                  className="min-w-0 flex-1 rounded-full border border-forest/20 bg-white/80 px-4 py-2.5 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#8a6a2f] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#725625] active:scale-95"
                >
                  {t.codeSubmit}
                </button>
              </form>
            )}

            {message && (
              <p role="status" className="text-sm text-forest/80">
                {message}
              </p>
            )}
          </div>
        </main>

        <footer className="mt-10 text-center font-sans text-xs text-forest/60">
          {t.footer}
        </footer>
      </div>
    </div>
  );
}
