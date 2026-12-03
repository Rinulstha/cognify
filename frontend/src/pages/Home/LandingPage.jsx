import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpenCheck,
  BrainCircuit,
  Check,
  FileText,
  Layers3,
  Menu,
  MessageCircle,
  Moon,
  Sparkles,
  Sun,
  Upload,
  WandSparkles,
  X,
} from 'lucide-react';

const features = [
  {
    title: 'Understand any PDF',
    description: 'Get clear, focused summaries that turn long readings into the ideas that matter.',
    icon: FileText,
    color: 'emerald',
  },
  {
    title: 'Ask better questions',
    description: 'Chat with your material and get answers grounded in the document you uploaded.',
    icon: MessageCircle,
    color: 'amber',
  },
  {
    title: 'Remember more',
    description: 'Make useful flashcards from your notes and review them at your own pace.',
    icon: Layers3,
    color: 'sky',
  },
  {
    title: 'Check your progress',
    description: 'Practice with quizzes built around the topics you are learning.',
    icon: BookOpenCheck,
    color: 'rose',
  },
];

const steps = [
  { title: 'Bring your material', description: 'Upload a PDF, lecture notes, or the reading you want to understand.', icon: Upload },
  { title: 'Make it make sense', description: 'Cognify turns your document into summaries, answers, cards, and quizzes.', icon: WandSparkles },
  { title: 'Learn with confidence', description: 'Review what matters, ask follow-up questions, and see what you know.', icon: BrainCircuit },
];

function useTheme() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('cognify-theme');
    return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    window.localStorage.setItem('cognify-theme', dark ? 'dark' : 'light');
  }, [dark]);

  return { dark, toggle: () => setDark((value) => !value) };
}

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Cognify home">
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-800 text-amber-200 shadow-sm dark:bg-emerald-300 dark:text-emerald-950">
        <BrainCircuit size={23} strokeWidth={1.8} />
      </span>
      <span className="text-xl font-extrabold tracking-tight text-emerald-950 dark:text-white">cognify</span>
    </Link>
  );
}

function LandingPage() {
  const { dark, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={`${dark ? 'dark' : ''} min-h-screen`}>
      <div className="min-h-screen overflow-hidden bg-[#fbfaf6] font-sans text-slate-800 antialiased transition-colors dark:bg-[#101b18] dark:text-slate-100">
        <header className="sticky top-0 z-40 border-b border-emerald-950/5 bg-[#fbfaf6]/90 backdrop-blur-xl dark:border-white/10 dark:bg-[#101b18]/90">
          <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
            <Brand />
            <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
              <a href="#features" className="text-sm font-medium text-slate-600 transition hover:text-emerald-800 dark:text-slate-300 dark:hover:text-emerald-200">Features</a>
              <a href="#how-it-works" className="text-sm font-medium text-slate-600 transition hover:text-emerald-800 dark:text-slate-300 dark:hover:text-emerald-200">How it works</a>
            </nav>
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={toggle}
                aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
                title={dark ? 'Switch to light theme' : 'Switch to dark theme'}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/10"
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <Link to="/login" className="hidden rounded-full px-4 py-2 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-950/5 dark:text-white dark:hover:bg-white/10 sm:inline-flex">Sign in</Link>
              <Link to="/register" className="hidden items-center gap-2 rounded-full bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 dark:bg-emerald-300 dark:text-emerald-950 dark:hover:bg-emerald-200 sm:inline-flex">
                Sign up <ArrowRight size={16} />
              </Link>
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 md:hidden dark:border-white/15 dark:text-white"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          </div>
          {menuOpen && (
            <nav className="border-t border-slate-200 px-5 py-4 md:hidden dark:border-white/10" aria-label="Mobile navigation">
              <div className="mx-auto flex max-w-7xl flex-col gap-3">
                <a href="#features" onClick={() => setMenuOpen(false)} className="py-2 text-sm font-medium">Features</a>
                <a href="#how-it-works" onClick={() => setMenuOpen(false)} className="py-2 text-sm font-medium">How it works</a>
                <div className="flex gap-3 border-t border-slate-200 pt-3 dark:border-white/10">
                  <Link to="/login" className="flex-1 rounded-full border border-slate-200 py-2.5 text-center text-sm font-semibold dark:border-white/15">Sign in</Link>
                  <Link to="/register" className="flex-1 rounded-full bg-emerald-800 py-2.5 text-center text-sm font-semibold text-white dark:bg-emerald-300 dark:text-emerald-950">Sign up</Link>
                </div>
              </div>
            </nav>
          )}
        </header>

        <main>
          <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 sm:pt-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:pb-32 lg:pt-24">
            <div className="absolute -left-40 top-16 h-80 w-80 rounded-full bg-amber-200/40 blur-3xl dark:bg-emerald-700/20" aria-hidden="true" />
            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-900/10 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-900 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-emerald-200 sm:text-sm">
                <Sparkles size={15} className="text-amber-500" /> Your study space, made smarter
              </span>
              <h1 className="mt-7 text-5xl font-black leading-[1.03] tracking-[-0.055em] text-emerald-950 dark:text-white sm:text-6xl lg:text-7xl">
                Make room for <span className="text-emerald-700 dark:text-emerald-300">understanding.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300 sm:text-xl">
                Turn dense PDFs into clear ideas, useful practice, and a study routine that feels like yours.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link to="/register" className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-800 px-7 py-4 font-bold text-white shadow-lg shadow-emerald-950/15 transition hover:-translate-y-0.5 hover:bg-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 dark:bg-emerald-300 dark:text-emerald-950 dark:hover:bg-emerald-200">
                  Get started <ArrowRight size={18} />
                </Link>
                <Link to="/login" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white/60 px-7 py-4 font-bold text-emerald-950 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10">I have an account</Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-2"><Check size={16} className="text-emerald-700 dark:text-emerald-300" /> Your materials, organized</span>
                <span className="inline-flex items-center gap-2"><Check size={16} className="text-emerald-700 dark:text-emerald-300" /> Learn at your own pace</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[560px] lg:mt-2">
              <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-emerald-200/60 via-transparent to-amber-200/60 blur-2xl dark:from-emerald-900/50 dark:to-amber-900/20" aria-hidden="true" />
              <div className="relative rounded-[2rem] border border-white bg-white/90 p-5 shadow-[0_30px_90px_-45px_rgba(6,78,59,0.42)] dark:border-white/10 dark:bg-[#172521] sm:p-7">
                <div className="flex items-center justify-between border-b border-slate-100 pb-5 dark:border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800 dark:bg-emerald-300/15 dark:text-emerald-200"><FileText size={21} /></div>
                    <div><p className="font-bold text-slate-900 dark:text-white">Cell Biology · Chapter 4</p><p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Your study workspace</p></div>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-300/10 dark:text-emerald-200">Ready to study</span>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-[#f4f6f0] p-4 dark:bg-white/5"><p className="text-2xl font-black text-emerald-800 dark:text-emerald-200">08</p><p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">Key ideas</p></div>
                  <div className="rounded-2xl bg-[#fff6e5] p-4 dark:bg-amber-300/10"><p className="text-2xl font-black text-amber-700 dark:text-amber-300">12</p><p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">Flashcards</p></div>
                  <div className="rounded-2xl bg-[#eef6f8] p-4 dark:bg-sky-300/10"><p className="text-2xl font-black text-sky-800 dark:text-sky-200">05</p><p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">Quiz questions</p></div>
                </div>
                <div className="mt-4 rounded-2xl border border-slate-100 p-5 dark:border-white/10">
                  <div className="flex items-center justify-between"><p className="text-sm font-bold text-slate-800 dark:text-slate-100">Quick summary</p><Sparkles size={16} className="text-amber-500" /></div>
                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">Cell membranes regulate what enters and leaves a cell. Their structure helps maintain balance while supporting communication and transport.</p>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10"><div className="h-full w-[72%] rounded-full bg-emerald-700 dark:bg-emerald-300" /></div>
                  <p className="mt-2 text-right text-xs font-semibold text-slate-400">Study progress · 72%</p>
                </div>
                <div className="mt-4 flex items-start gap-3 rounded-2xl bg-emerald-950 p-4 text-white shadow-md dark:bg-emerald-300 dark:text-emerald-950">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 dark:bg-emerald-950/10"><BrainCircuit size={19} /></div>
                  <div><p className="text-xs font-bold uppercase tracking-wider text-emerald-200 dark:text-emerald-900">Cognify study chat</p><p className="mt-1 text-sm leading-5">Want to review the difference between diffusion and osmosis?</p></div>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl dark:border-white/10 dark:bg-[#1d2d27] sm:flex">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-amber-700 dark:bg-amber-300/15 dark:text-amber-200"><Sparkles size={17} /></span>
                <span className="text-sm font-bold text-slate-800 dark:text-white">A little progress adds up.</span>
              </div>
            </div>
          </section>

          <section id="features" className="scroll-mt-24 border-y border-emerald-950/5 bg-white/70 py-20 dark:border-white/10 dark:bg-white/[0.025] sm:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">Tools that work together</p>
                <h2 className="mt-4 text-3xl font-black tracking-tight text-emerald-950 dark:text-white sm:text-4xl">From first read to ready for the exam.</h2>
                <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">Everything you need to make your own study materials and stay curious along the way.</p>
              </div>
              <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {features.map(({ title, description, icon: Icon, color }) => (
                  <li key={title} className="group rounded-3xl border border-slate-200/80 bg-[#fbfaf6] p-6 transition duration-200 hover:-translate-y-1 hover:border-emerald-900/20 hover:shadow-xl hover:shadow-emerald-950/5 dark:border-white/10 dark:bg-[#172521] dark:hover:border-emerald-200/30">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${color === 'emerald' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-300/15 dark:text-emerald-200' : color === 'amber' ? 'bg-amber-100 text-amber-800 dark:bg-amber-300/15 dark:text-amber-200' : color === 'sky' ? 'bg-sky-100 text-sky-800 dark:bg-sky-300/15 dark:text-sky-200' : 'bg-rose-100 text-rose-800 dark:bg-rose-300/15 dark:text-rose-200'}`}><Icon size={22} /></span>
                    <h3 className="mt-5 text-lg font-extrabold text-slate-900 dark:text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="how-it-works" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
              <div><p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">A calmer way to study</p><h2 className="mt-4 text-3xl font-black tracking-tight text-emerald-950 dark:text-white sm:text-4xl">Three steps. One clearer path.</h2><p className="mt-4 max-w-md leading-7 text-slate-600 dark:text-slate-300">Start with the material you already have. Cognify helps you turn it into a plan you can actually use.</p></div>
              <ol className="grid gap-4 sm:grid-cols-3">
                {steps.map(({ title, description, icon: Icon }, index) => (
                  <li key={title} className="relative rounded-3xl border border-slate-200/80 bg-white p-6 dark:border-white/10 dark:bg-[#172521]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-800 text-white dark:bg-emerald-300 dark:text-emerald-950"><Icon size={21} /></span>
                    <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">Step 0{index + 1}</p>
                    <h3 className="mt-2 font-extrabold text-slate-900 dark:text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
            <div className="relative overflow-hidden rounded-[2rem] bg-emerald-950 px-6 py-14 text-center text-white dark:bg-emerald-300 dark:text-emerald-950 sm:px-12 sm:py-20">
              <div className="absolute -right-16 -top-28 h-72 w-72 rounded-full border-[38px] border-white/5 dark:border-emerald-950/5" aria-hidden="true" />
              <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full border-[48px] border-amber-300/10 dark:border-emerald-950/5" aria-hidden="true" />
              <div className="relative mx-auto max-w-2xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-200 dark:text-emerald-800">Your next study session starts here</p><h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">Ready to learn in a way that clicks?</h2><p className="mx-auto mt-5 max-w-xl leading-7 text-emerald-100 dark:text-emerald-950/75">Bring your notes. Ask questions. Build confidence one idea at a time.</p><Link to="/register" className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-amber-300 px-7 py-4 font-extrabold text-emerald-950 transition hover:-translate-y-0.5 hover:bg-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-950 dark:bg-emerald-950 dark:text-white dark:hover:bg-emerald-900">Create your account <ArrowRight size={18} /></Link></div>
            </div>
          </section>
        </main>

        <footer className="border-t border-emerald-950/5 py-7 dark:border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-sm text-slate-500 sm:flex-row sm:px-8 dark:text-slate-400"><Brand /><p>© {new Date().getFullYear()} Cognify. Make learning yours.</p><div className="flex gap-5"><Link to="/login" className="font-semibold hover:text-emerald-800 dark:hover:text-emerald-200">Sign in</Link><Link to="/register" className="font-semibold hover:text-emerald-800 dark:hover:text-emerald-200">Sign up</Link></div></div>
        </footer>
      </div>
    </div>
  );
}

export default LandingPage;
