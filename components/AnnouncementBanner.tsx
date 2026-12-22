"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Megaphone, X } from "lucide-react";

const REAJUSTE_DATA = "2027-01-04";

// ponytail: um aviso fixo por enquanto. Se precisar de mais de um no futuro, isso vira uma lista/tabela.
function reajusteJaValeu(): boolean {
  const hoje = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());
  return hoje >= REAJUSTE_DATA;
}

export function AnnouncementBanner() {
  const [fase, setFase] = useState<"antes" | "depois" | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const atual = reajusteJaValeu() ? "depois" : "antes";
    setFase(atual);
    try {
      if (!localStorage.getItem(`aviso-reajuste-${atual}`)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible || !fase) return null;

  function dismiss() {
    setVisible(false);
    try {
      localStorage.setItem(`aviso-reajuste-${fase}`, "1");
    } catch {}
  }

  return (
    <div className="mb-6 flex flex-col items-start gap-4 rounded-card border-2 border-accent/40 bg-accent/15 p-6 shadow-card sm:flex-row sm:items-center">
      <Megaphone className="h-8 w-8 shrink-0 text-accent" />
      <div className="flex-1 text-base leading-relaxed text-ink-100">
        {fase === "antes" ? (
          <>
            <span className="block font-display text-lg font-bold text-accent">Reajuste de valores</span>
            A partir de <span className="font-bold text-ink-100">04/01/2027</span> nossos serviços terão novos
            valores. Aproveite os preços de 2026 e antecipe seu pedido para garantir as condições atuais.
            <Link
              href="/novo-pedido"
              className="ml-2 inline-block font-bold text-accent underline hover:text-accent-600"
            >
              Fazer pedido agora
            </Link>
          </>
        ) : (
          <>
            <span className="block font-display text-lg font-bold text-accent">Valores atualizados</span>
            A partir de <span className="font-bold text-ink-100">04/01/2027</span> os valores dos nossos
            serviços foram reajustados. Consulte o valor atualizado ao enviar seu pedido.
          </>
        )}
      </div>
      <button
        type="button"
        onClick={dismiss}
        title="Dispensar aviso"
        className="shrink-0 self-start text-ink-500 hover:text-ink-300 sm:self-center"
      >
        <X className="h-5 w-5" />
      </button>
    </div>
  );
}
