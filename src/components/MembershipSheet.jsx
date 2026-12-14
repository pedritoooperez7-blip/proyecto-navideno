import { useEffect, useId, useState } from 'react';
import { X } from 'lucide-react';
import { membershipCopy } from '../store/membership';

export default function MembershipSheet({
  open,
  onClose,
  lang,
  user,
  inviteReady,
  onJoin,
  onLeave,
}) {
  const copy = membershipCopy[lang] || membershipCopy.es;
  const titleId = useId();
  const [view, setView] = useState('home');
  const [name, setName] = useState('');

  const isAtelier = user.plan === 'atelier';

  useEffect(() => {
    if (!open) return;
    setName(user.member?.name || '');
    if (isAtelier && user.member) setView('home');
    else if (inviteReady || (isAtelier && !user.member)) setView('enroll');
    else setView('home');
  }, [open, inviteReady, isAtelier, user.member]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const confirmJoin = (event) => {
    event.preventDefault();
    if (!name.trim()) return;
    onJoin(name);
    setView('home');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div className="absolute inset-0 bg-forest/40 backdrop-blur-sm" onClick={onClose} />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-cream shadow-2xl sm:rounded-3xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-forest/10 bg-cream/95 px-5 py-4 backdrop-blur">
          <p className="font-sans text-xs uppercase tracking-[0.28em] text-gold">{copy.eyebrow}</p>
          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-forest transition hover:bg-white"
            aria-label={copy.close}
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-6 p-5 pb-8">
          {view === 'enroll' && (
            <form onSubmit={confirmJoin} className="space-y-5">
              <div>
                <h2 id={titleId} className="font-serif text-3xl font-medium text-forest">
                  {copy.atelierName}
                </h2>
                <p className="mt-2 font-sans text-sm leading-relaxed text-forest/70">{copy.nameHint}</p>
              </div>
              <div>
                <label htmlFor="member-name" className="mb-2 block font-sans text-sm text-forest/70">
                  {copy.nameLabel}
                </label>
                <input
                  id="member-name"
                  value={name}
                  onChange={(event) => setName(event.target.value.slice(0, 40))}
                  placeholder={copy.namePh}
                  autoComplete="name"
                  required
                  className="w-full rounded-2xl border border-forest/15 bg-white/80 px-4 py-3 font-serif text-lg text-forest outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/25"
                />
              </div>
              <p className="font-sans text-sm text-forest/60">{copy.courtesy}</p>
              <div className="flex flex-col gap-2">
                <button
                  type="submit"
                  className="h-12 rounded-full bg-forest font-sans text-sm font-medium text-cream transition hover:bg-[#173b2c]"
                >
                  {copy.confirm}
                </button>
                {!isAtelier && (
                  <button
                    type="button"
                    onClick={() => setView('home')}
                    className="h-11 rounded-full font-sans text-sm text-forest/70 transition hover:text-forest"
                  >
                    {copy.back}
                  </button>
                )}
              </div>
            </form>
          )}

          {view === 'leave' && (
            <div className="space-y-5">
              <h2 id={titleId} className="font-serif text-3xl font-medium text-forest">
                {copy.leaveTitle}
              </h2>
              <p className="font-sans text-sm leading-relaxed text-forest/75">{copy.leaveBody}</p>
              <button
                type="button"
                onClick={() => {
                  onLeave();
                  setView('home');
                }}
                className="h-12 w-full rounded-full bg-forest font-sans text-sm font-medium text-cream"
              >
                {copy.leaveConfirm}
              </button>
              <button
                type="button"
                onClick={() => setView('home')}
                className="h-11 w-full rounded-full font-sans text-sm text-forest/70"
              >
                {copy.stay}
              </button>
            </div>
          )}

          {view === 'home' && isAtelier && user.member && (
            <div className="space-y-6">
              <h2 id={titleId} className="sr-only">
                {copy.atelierName}
              </h2>
              <MemberCard copy={copy} member={user.member} lang={lang} />
              <BenefitList items={copy.atelierBenefits} tone="quiet" />
              <button
                type="button"
                onClick={() => setView('leave')}
                className="font-sans text-sm text-forest/50 underline-offset-4 hover:text-forest hover:underline"
              >
                {copy.leave}
              </button>
            </div>
          )}

          {view === 'home' && isAtelier && !user.member && (
            <div className="space-y-5">
              <h2 id={titleId} className="font-serif text-3xl font-medium text-forest">
                {copy.atelierName}
              </h2>
              <p className="font-sans text-sm text-forest/70">{copy.courtesy}</p>
              <button
                type="button"
                onClick={() => setView('enroll')}
                className="h-12 w-full rounded-full bg-forest font-sans text-sm font-medium text-cream"
              >
                {copy.addName}
              </button>
            </div>
          )}

          {view === 'home' && !isAtelier && (
            <div className="space-y-5">
              <div>
                <h2 id={titleId} className="font-serif text-3xl font-medium leading-tight text-forest">
                  {copy.title}
                </h2>
                <p className="mt-3 font-sans text-sm leading-relaxed text-forest/70">{copy.lead}</p>
              </div>

              <article className="rounded-2xl border border-forest/10 bg-white/70 p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-2xl text-forest">{copy.lumenName}</h3>
                    <p className="font-sans text-xs uppercase tracking-[0.18em] text-forest/45">
                      {copy.lumenKicker}
                    </p>
                  </div>
                  <span className="font-sans text-xs uppercase tracking-[0.16em] text-gold">
                    {copy.current}
                  </span>
                </div>
                <BenefitList items={copy.lumenBenefits} />
              </article>

              <article className="rounded-2xl bg-forest p-4 text-cream">
                <h3 className="font-serif text-2xl">{copy.atelierName}</h3>
                <p className="font-sans text-xs uppercase tracking-[0.18em] text-gold">{copy.atelierKicker}</p>
                <BenefitList items={copy.atelierBenefits} tone="inverse" />
                <p className="mt-4 font-sans text-sm text-cream/75">{copy.courtesy}</p>
                <button
                  type="button"
                  onClick={() => setView('enroll')}
                  className="mt-4 h-12 w-full rounded-full bg-cream font-sans text-sm font-medium text-forest transition hover:bg-white"
                >
                  {copy.join}
                </button>
              </article>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function MemberCard({ copy, member, lang }) {
  const since = member.since
    ? new Date(member.since).toLocaleDateString(lang === 'es' ? 'es' : 'en', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : copy.cardSeason;

  return (
    <div className="rounded-2xl bg-forest px-5 py-6 text-cream">
      <p className="font-sans text-xs uppercase tracking-[0.32em] text-gold">{copy.cardHouse}</p>
      <p className="mt-6 font-serif text-4xl leading-none">{copy.atelierName}</p>
      <div className="mt-8 border-t border-cream/15 pt-4">
        <p className="font-serif text-2xl">{member.name}</p>
        <div className="mt-3 flex items-end justify-between gap-3 font-sans text-xs uppercase tracking-[0.16em] text-cream/70">
          <span>{member.number}</span>
          <span>{since}</span>
        </div>
      </div>
    </div>
  );
}

function BenefitList({ items, tone = 'quiet' }) {
  const color = tone === 'inverse' ? 'text-cream/80' : 'text-forest/75';
  return (
    <ul className={`mt-4 space-y-2 font-sans text-sm ${color}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span aria-hidden="true" className="text-gold">
            —
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
