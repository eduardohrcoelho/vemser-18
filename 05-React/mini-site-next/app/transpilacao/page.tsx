import Link from "next/link";
import InfoCard from "@/components/InfoCard";

export default function TranspilacaoPage() {
  return (
    <div className="space-y-8">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
          Rota /transpilacao
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
          Transpilação do TypeScript (TS) para JavaScript (JS)
        </h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          Navegadores executam JavaScript — não TypeScript. Por isso, antes de o
          código chegar ao usuário, ele passa por uma etapa chamada{" "}
          <strong className="text-slate-900">transpilação</strong>: o código em
          um idioma de programação de alto nível (TS) é convertido em outro
          idioma equivalente de alto nível (JS), removendo anotações de tipo,
          interfaces e sintaxes exclusivas do TypeScript.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-950 p-5 text-slate-100">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-indigo-300">
            Código escrito em TypeScript (.ts)
          </p>
          <pre className="overflow-x-auto text-sm leading-relaxed">
            <code>{`interface Usuario {
  nome: string;
  idade: number;
}

function saudar(usuario: Usuario): string {
  return \`Olá, \${usuario.nome}!\`;
}`}</code>
          </pre>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-950 p-5 text-slate-100">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-emerald-300">
            Resultado transpilado em JavaScript (.js)
          </p>
          <pre className="overflow-x-auto text-sm leading-relaxed">
            <code>{`function saudar(usuario) {
  return \`Olá, \${usuario.nome}!\`;
}`}</code>
          </pre>
        </div>
      </div>

      <section className="grid gap-6 md:grid-cols-3">
        <InfoCard
          etiqueta="Oficial"
          titulo="tsc (TypeScript Compiler)"
          descricao="Faz tanto a checagem de tipos (type checking) quanto a emissão dos arquivos .js e declarações de tipo (.d.ts)."
        />
        <InfoCard
          etiqueta="Velocidade"
          titulo="SWC e esbuild"
          descricao="Transpiladores modernos escritos em Rust/Go que apenas removem os tipos para gerar JS muito mais rápido durante o build."
        />
        <InfoCard
          etiqueta="Compatibilidade"
          titulo="Babel"
          descricao="Converte TS e JS moderno em versões compatíveis com navegadores antigos; costuma ser usado junto com tsc apenas para checar tipos."
        />
      </section>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
        <strong>Ponto-chave:</strong> a checagem de tipos acontece somente no
        desenvolvimento e no build. Em tempo de execução no navegador, os tipos
        já não existem — por isso frameworks como Next.js combinam transpilação
        rápida com validação de tipos via TypeScript.
      </div>

      <div className="flex justify-between border-t border-slate-200 pt-6">
        <Link href="/" className="text-sm font-semibold text-slate-600 hover:text-slate-900">
          ← Voltar ao Início
        </Link>
        <Link href="/react-vite" className="text-sm font-semibold text-indigo-700 hover:text-indigo-900">
          Próximo: React + Vite →
        </Link>
      </div>
    </div>
  );
}