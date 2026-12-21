import Link from "next/link";
import InfoCard from "@/components/InfoCard";
import DemoContador from "@/components/DemoContador";

export default function NextjsPage() {
  return (
    <div className="space-y-8">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
          Rota /nextjs
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
          Estrutura do framework Next.js
        </h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          O <strong>Next.js</strong> (mantido pela <strong>Vercel</strong>; linha
          ativa <strong>16.5</strong> em dezembro de 2026) é um framework
          full-stack para React que configura roteamento por arquivos,
          otimização de build, compilador e renderização no servidor e no
          cliente.
        </p>
      </div>

      <section className="grid gap-6 md:grid-cols-2">
        <InfoCard
          etiqueta="Padrão atual"
          titulo="App Router (pasta app/)"
          descricao="Introduzido como evolução do roteamento do Next.js. Usa arquivos convencionais como page.tsx e layout.tsx, suporta layouts aninhados, streaming com Suspense, Server Functions e utiliza React Server Components por padrão."
        />
        <InfoCard
          etiqueta="Original / Legado"
          titulo="Pages Router (pasta pages/)"
          descricao="Modelo original do framework, em que cada arquivo dentro de pages/ (como pages/sobre.tsx) vira diretamente uma rota. Continua suportado e mantido para projetos existentes, mas novos projetos devem priorizar o App Router."
        />
      </section>

      <section className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-slate-700">
            <tr>
              <th className="px-5 py-3 font-semibold">Característica</th>
              <th className="px-5 py-3 font-semibold">Server Component (padrão)</th>
              <th className="px-5 py-3 font-semibold">Client Component ("use client")</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-600">
            <tr>
              <td className="px-5 py-3 font-medium text-slate-900">Como declarar</td>
              <td className="px-5 py-3">Não precisa de diretiva especial no App Router.</td>
              <td className="px-5 py-3">
                Adicione <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">"use client"</code> no topo do arquivo.
              </td>
            </tr>
            <tr>
              <td className="px-5 py-3 font-medium text-slate-900">Quando usar</td>
              <td className="px-5 py-3">
                Buscar dados de APIs ou bancos perto da origem, usar chaves secretas
                com segurança e enviar menos JavaScript ao navegador.
              </td>
              <td className="px-5 py-3">
                Estado e eventos (<code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">useState</code>,{" "}
                <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">onClick</code>,{" "}
                <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">onChange</code>),{" "}
                <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">useEffect</code> e APIs do navegador como{" "}
                <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">localStorage</code>.
              </td>
            </tr>
            <tr>
              <td className="px-5 py-3 font-medium text-slate-900">Impacto no bundle</td>
              <td className="px-5 py-3">O código do componente fica no servidor; vai apenas o resultado renderizado.</td>
              <td className="px-5 py-3">O JS do componente é enviado ao navegador para realizar a hidratação.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <DemoContador labelBotao="Testar cliques" />

      <div className="flex justify-between border-t border-slate-200 pt-6">
        <Link href="/react-vite" className="text-sm font-semibold text-slate-600 hover:text-slate-900">
          ← Anterior: React + Vite
        </Link>
        <Link href="/" className="text-sm font-semibold text-indigo-700 hover:text-indigo-900">
          Voltar ao Início
        </Link>
      </div>
    </div>
  );
}