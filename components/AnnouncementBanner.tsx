"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Megaphone, X } from "lucide-react";

// ponytail: um aviso fixo por enquanto. Se precisar de mais de um no futuro, isso vira uma lista/tabela.
const DISMISS_KEY = "aviso-reajuste-2027-01-04";

export function AnnouncementBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(DISMISS_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  function dismiss() {
    setVisible(false);
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {}
  }

  return (
    <div className="mb-6 flex items-start gap-3 rounded-card border border-accent/30 bg-accent/10 p-4 sm:items-center">
      <Megaphone className="mt-0.5 h-5 w-5 shrink-0 text-accent sm:mt-0" />
      <div className="flex-1 text-[13px] leading-relaxed text-ink-200">
        <span className="font-semibold text-accent">Reajuste de valores: </span>
        a partir de <span className="font-semibold text-ink-100">04/01/2027</span> nossos serviços terão novos
        valores. Aproveite os preços de 2026 e antecipe seu pedido para garantir as condições atuais.
        <Link href="/novo-pedido" className="ml-2 font-semibold text-accent underline hover:text-accent-600">
          Fazer pedido agora
        </Link>
      </div>
      <button
        type="button"
        onClick={dismiss}
        title="Dispensar aviso"
        className="shrink-0 text-ink-500 hover:text-ink-300"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
