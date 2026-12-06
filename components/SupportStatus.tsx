"use client";

import { useEffect, useState } from "react";
import { isSupportOnline } from "@/lib/business-hours";

export function SupportStatus() {
  const [online, setOnline] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => setOnline(isSupportOnline());
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  if (online === null) return null;

  return (
    <div className="flex items-center gap-1.5 text-[11px]">
      <span className={`h-1.5 w-1.5 rounded-full ${online ? "bg-ok" : "bg-ink-500"}`} />
      <span className={online ? "text-ok" : "text-ink-500"}>
        {online ? "Equipe online agora" : "Fora do horário de atendimento (seg a sex, 8h–18h)"}
      </span>
    </div>
  );
}
