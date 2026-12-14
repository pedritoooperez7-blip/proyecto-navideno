import { useEffect, useRef, useState } from 'react';
import { KeyRound, Sparkles, Share2 } from 'lucide-react';
import Header from './components/Header';
import Scene from './components/Scene';
import FallbackTree from './components/FallbackTree';
import Snow from './components/Snow';
import CustomizePanel from './components/CustomizePanel';
import MembershipSheet from './components/MembershipSheet';
import SharedView from './components/SharedView';
import useWebGL from './hooks/useWebGL';
import useTreeStore from './hooks/useTreeStore';
import { buildShareUrl } from './utils/share';
import { isAtelierCode } from './store/membership';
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
  const [statusMsg, setStatusMsg] = useState('');
  const [panelOpen, setPanelOpen] = useState(false);
  const [membershipOpen, setMembershipOpen] = useState(false);
  const [inviteReady, setInviteReady] = useState(false);

  const hasWebGL = useWebGL();
  const t = texts[lang];
  const audioRef = useRef(null);

  const {
    tree,
    user,
    theme,
    isSharedView,
    updateTree,
    setTheme,
    spendStars,
    joinAtelier,
    leaveAtelier,
    exitSharedView,
  } = useTreeStore();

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
    const value = code.trim();
    if (!value) {
      setStatusMsg(t.codeEmpty);
      return;
    }
    if (isAtelierCode(value)) {
      setInviteReady(true);
      setMembershipOpen(true);
      setStatusMsg(t.codeOk);
      return;
    }
    setStatusMsg(t.codeBad);
  };

  const openMembership = () => {
    setPanelOpen(false);
    setInviteReady(false);
    setMembershipOpen(true);
  };

  const handleShare = async () => {
    const url = buildShareUrl(tree);
    try {
      if (navigator.share) {
        await navigator.share({
          title: lang === 'es' ? 'Mi árbol de Navidad' : 'My Christmas tree',
          text:
            tree.message ||
            (lang === 'es'
              ? 'Te he creado un árbol de Navidad'
              : 'I created a Christmas tree for you'),
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        setStatusMsg(
          lang === 'es' ? 'Enlace copiado al portapapeles' : 'Link copied to clipboard'
        );
      }
    } catch {
      // usuario canceló o error
    }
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
          plan={user.plan}
          onOpenMembership={openMembership}
        />

        {isSharedView ? (
          <SharedView
            t={t}
            lang={lang}
            theme={theme}
            tree={tree}
            hasWebGL={hasWebGL}
            userStars={user.stars}
            onSpendStars={spendStars}
            onCreateOwn={exitSharedView}
          />
        ) : (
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

            {tree.message && (
              <p className="mt-4 max-w-sm rounded-2xl bg-white/60 px-4 py-2 text-sm italic text-forest/80 animate-fadeUp">
                “{tree.message}”
              </p>
            )}

            <div className="mt-4 w-full max-w-xl animate-fadeUp [animation-delay:150ms]">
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

            <div className="mt-6 flex w-full flex-col items-center gap-4 animate-fadeUp [animation-delay:300ms]">
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  className={primaryBtn}
                  onClick={() => setPanelOpen(true)}
                >
                  <Sparkles size={18} aria-hidden="true" />
                  {t.cta}
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white/80 px-5 py-3.5 text-sm font-medium text-forest transition hover:bg-white"
                >
                  <Share2 size={17} />
                  {lang === 'es' ? 'Compartir' : 'Share'}
                </button>
              </div>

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

              {statusMsg && (
                <p role="status" className="text-sm text-forest/80">
                  {statusMsg}
                </p>
              )}
            </div>
          </main>
        )}

        <footer className="mt-10 text-center font-sans text-xs text-forest/60">
          {t.footer}
          {user.plan === 'atelier' && (
            <span className="ml-2 rounded-full bg-gold/20 px-2 py-0.5 text-xs font-medium text-[#8a6a2f]">
              Atelier
            </span>
          )}
        </footer>
      </div>

      {!isSharedView && (
        <CustomizePanel
          open={panelOpen}
          onClose={() => setPanelOpen(false)}
          tree={tree}
          user={user}
          theme={theme}
          lang={lang}
          onSetTheme={setTheme}
          onUpdateTree={updateTree}
          onOpenMembership={openMembership}
        />
      )}

      <MembershipSheet
        open={membershipOpen}
        onClose={() => {
          setMembershipOpen(false);
          setInviteReady(false);
        }}
        lang={lang}
        user={user}
        inviteReady={inviteReady}
        onJoin={joinAtelier}
        onLeave={leaveAtelier}
      />
    </div>
  );
}
