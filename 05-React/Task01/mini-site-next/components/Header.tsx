import Link from "next/link";

// Interface define quais props este componente aceita (TypeScript)
interface HeaderProps {
  titulo: string;
}

const links = [
  { href: "/", label: "Início" },
  { href: "/transpilacao", label: "TS → JS" },
  { href: "/react-vite", label: "React + Vite" },
  { href: "/nextjs", label: "Next.js" },
];

export default function Header({ titulo }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-indigo-400 hover:text-indigo-300"
        >
          {titulo}
        </Link>

        <nav aria-label="Navegação principal" className="flex flex-wrap gap-2">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-200 transition hover:bg-slate-800 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}