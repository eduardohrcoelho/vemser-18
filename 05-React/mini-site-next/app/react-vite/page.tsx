import Link from "next/link";
import InfoCard from "@/components/InfoCard";

export default function ReactVitePage() {
  return (
    <div className="space-y-8">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
          Rota /react-vite
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
          Estrutura do React puro em Vite
        </h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          O <strong>Vite</strong> (linha <strong>8.4</strong> em novembro de 2026)
          é uma ferramenta de desenvolvimento e build que sobe o projeto React
          como uma SPA (Single Page Application) extremamente rápida. Por não
          ser um framework opinativo, você escolhe bibliotecas separadas para
          renderização no navegador e navegação entre telas.
        </p>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-3 text-xl font-bold text-slate-900">
          Pastas comuns em um projeto React + Vite
        </h2>
        <pre className="overflow-x-auto rounded-lg bg-slate-950 p-4 text-sm text-slate-100">
          <code>{`meu-app-vite/
├── index.html          # Arquivo HTML único com <div id="root"></div>
├── package.json        # Dependências e scripts (dev, build)
├── vite.config.ts      # Configurações do Vite e plugins
└── src/
    ├── main.tsx        # Conecta o React à div#root usando React DOM
    ├── App.tsx         # Componente raiz da aplicação
    └── components/     # Componentes reutilizáveis`}</code>
        </pre>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <InfoCard
          etiqueta="Renderização"
          titulo="React DOM (react-dom)"
          descricao="O React em si descreve a interface de forma abstrata. É o pacote react-dom (na linha 19.3 em 2026) que faz a ponte com o navegador: cria a raiz com createRoot(document.getElementById('root')), atualiza o DOM real de forma eficiente e gerencia eventos na web."
        />
        <InfoCard
          etiqueta="Roteamento"
          titulo="React Router"
          descricao="Como o Vite entrega um único index.html, você precisa de uma biblioteca para trocar de tela conforme a URL sem recarregar a página. É aí que entra o React Router — hoje evoluído para cobrir desde roteamento declarativo até um modo framework completo com Vite."
        />
      </section>

      <section className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-slate-700">
            <tr>
              <th className="px-5 py-3 font-semibold">Aspecto do React Router</th>
              <th className="px-5 py-3 font-semibold">Informação atualizada (dez/2026)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-600">
            <tr>
              <td className="px-5 py-3 font-medium text-slate-900">Versão atual</td>
              <td className="px-5 py-3">
                <strong>v8</strong> (lançada em 17 de junho de 2026). Passou a exigir Node 22.22+, React 19.2.7+ e Vite 7+, e removeu o antigo pacote{" "}
                <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">react-router-dom</code>{" "}
                em favor de <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">react-router</code> e{" "}
                <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">react-router/dom</code>.
              </td>
            </tr>
            <tr>
              <td className="px-5 py-3 font-medium text-slate-900">Aplicação</td>
              <td className="px-5 py-3">
                Gerenciamento de rotas, links, parâmetros de URL, rotas aninhadas,
                carregamento/mutação de dados e code splitting automático (nos modos
                Declarative, Data e Framework).
              </td>
            </tr>
            <tr>
              <td className="px-5 py-3 font-medium text-slate-900">Fabricante / Mantenedor</td>
              <td className="px-5 py-3">
                Criado originalmente por Michael Jackson e Ryan Florence; fundido ao
                ecossistema <strong>Remix</strong> e hoje mantido pela equipe{" "}
                <strong>Remix (apoiada pela Shopify)</strong> sob um modelo de{" "}
                <strong>governança aberta</strong> (open governance) guiado por um comitê.
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <div className="flex justify-between border-t border-slate-200 pt-6">
        <Link href="/transpilacao" className="text-sm font-semibold text-slate-600 hover:text-slate-900">
          ← Anterior: Transpilação TS → JS
        </Link>
        <Link href="/nextjs" className="text-sm font-semibold text-indigo-700 hover:text-indigo-900">
          Próximo: Next.js →
        </Link>
      </div>
    </div>
  );
}