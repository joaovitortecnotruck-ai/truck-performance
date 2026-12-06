const TZ = "America/Sao_Paulo";

// ponytail: horário fixo (seg a sex, 8h-18h); se virar configurável no admin, mover pra tabela de settings.
export function isSupportOnline(date = new Date()): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    weekday: "short",
    hour: "numeric",
    hour12: false,
  }).formatToParts(date);
  const weekday = parts.find((p) => p.type === "weekday")?.value;
  const hour = Number(parts.find((p) => p.type === "hour")?.value);
  if (weekday === "Sat" || weekday === "Sun") return false;
  return hour >= 8 && hour < 18;
}
