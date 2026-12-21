interface FooterProps {
  autor: string;
  ano: number;
}

export default function Footer({ autor, ano }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 py-6 text-sm text-slate-600 sm:flex-row">
        <p>
          {autor} © {ano} — Mini site em React / Next.js (App Router + Tailwind)
        </p>
        <p className="text-slate-500">Task React & Next.js</p>
      </div>
    </footer>
  );
}