import Link from "next/link";

interface InfoCardProps {
  etiqueta: string;
  titulo: string;
  descricao: string;
  href?: string;
  textoLink?: string;
}

export default function InfoCard({
  etiqueta,
  titulo,
  descricao,
  href,
  textoLink = "Ver detalhes",
}: InfoCardProps) {
  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-300 hover:shadow-md">
      <span className="mb-3 self-start rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700">
        {etiqueta}
      </span>

      <h3 className="mb-2 text-lg font-bold text-slate-900">{titulo}</h3>
      <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-600">
        {descricao}
      </p>

      {href && (
        <Link
          href={href}
          className="inline-flex items-center text-sm font-semibold text-indigo-700 hover:text-indigo-900 hover:underline"
        >
          {textoLink} →
        </Link>
      )}
    </article>
  );
}