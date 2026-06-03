import { Brain, Sparkles, Trophy, Zap } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Des milliers de questions",
    desc: "Culture générale, ciné, sport, histoire… il y en a pour tous les goûts.",
  },
  {
    icon: Zap,
    title: "Parties éclair",
    desc: "Des quiz rapides à jouer n'importe où, n'importe quand.",
  },
  {
    icon: Trophy,
    title: "Classements",
    desc: "Grimpe dans le classement et défie tes amis.",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* Glow background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-10rem] h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-brand-600/30 blur-3xl" />
        <div className="absolute bottom-[-12rem] right-[-8rem] h-[28rem] w-[28rem] rounded-full bg-fuchsia-600/20 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 py-20 text-center">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-brand-50/80 backdrop-blur">
          <Sparkles className="h-4 w-4 text-brand-500" />
          Bienvenue sur Super Quiz
        </span>

        <h1 className="bg-gradient-to-br from-white via-white to-brand-500 bg-clip-text text-5xl font-black leading-tight tracking-tight text-transparent sm:text-7xl">
          Teste tes connaissances.
          <br />
          Deviens incollable.
        </h1>

        <p className="mt-6 max-w-xl text-lg text-slate-300">
          Super Quiz, c&apos;est le jeu qui transforme ta curiosité en super-pouvoir.
          Prêt à relever le défi&nbsp;?
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button className="rounded-xl bg-brand-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-500 hover:shadow-brand-500/40">
            Commencer un quiz
          </button>
          <button className="rounded-xl border border-white/15 bg-white/5 px-8 py-3.5 text-base font-semibold text-white backdrop-blur transition hover:bg-white/10">
            En savoir plus
          </button>
        </div>

        <div className="mt-20 grid w-full gap-5 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 text-left backdrop-blur transition hover:border-brand-500/40 hover:bg-white/[0.07]"
            >
              <Icon className="h-8 w-8 text-brand-500" />
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm text-slate-400">{desc}</p>
            </div>
          ))}
        </div>

        <footer className="mt-20 text-sm text-slate-500">
          © {new Date().getFullYear()} Super Quiz — Fait avec ❤️ par Calabroche
        </footer>
      </div>
    </main>
  );
}
