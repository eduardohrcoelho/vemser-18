"use client";

import { useState } from "react";

interface DemoContadorProps {
  labelBotao: string;
}

export default function DemoContador({ labelBotao }: DemoContadorProps) {
  const [cliques, setCliques] = useState(0);

  return (
    <div className="flex flex-col items-start gap-3 rounded-xl border border-indigo-200 bg-indigo-50 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm font-semibold text-indigo-950">
          Exemplo vivo de Client Component ("use client")
        </p>
        <p className="text-sm text-indigo-900">
          Este contador usa <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs">useState</code> e{" "}
          <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs">onClick</code>, então precisa rodar no navegador.
        </p>
      </div>

      <button
        type="button"
        onClick={() => setCliques((atual) => atual + 1)}
        className="shrink-0 rounded-lg bg-indigo-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-800"
      >
        {labelBotao}: {cliques}
      </button>
    </div>
  );
}