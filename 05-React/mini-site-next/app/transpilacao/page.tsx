import InfoCard from "@/components/InfoCard";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-indigo-700">
          Mini site desenvolvido com Next.js App Router + Tailwind CSS
        </p>
        <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Fundamentos de TypeScript, React com Vite e Next.js
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-slate-600">
          Este site reúne os principais conceitos da base moderna do front-end:
          como o código TypeScript vira JavaScript para rodar no navegador, o
          papel do React DOM e do React Router em projetos Vite e a arquitetura
          do Next.js (App Router, Pages Router, Server e Client Components).
        </p>
      </section>

      <section aria-labelledby="titulo-temas">
        <h2 id="titulo-temas" className="mb-4 text-xl font-bold text-slate-900">
          Explore os temas
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          <InfoCard
            etiqueta="Fundamentos"
            titulo="Transpilação TS → JS"
            descricao="Entenda por que navegadores não executam TypeScript diretamente e como tsc, Babel e SWC fazem essa conversão."
            href="/transpilacao"
            textoLink="Estudar transpilação"
          />

          <InfoCard
            etiqueta="SPA"
            titulo="React puro em Vite"
            descricao="Estrutura de um projeto React sem framework full-stack: o papel do React DOM e do React Router (versão, uso e mantenedor)."
            href="/react-vite"
            textoLink="Ver React + Vite"
          />

          <InfoCard
            etiqueta="Framework"
            titulo="Estrutura do Next.js"
            descricao="Diferenças entre App Router e Pages Router e quando usar Server Components ou Client Components."
            href="/nextjs"
            textoLink="Explorar Next.js"
          />
        </div>
      </section>
    </div>
  );
}