import { useEffect, useState } from "react";
import { profile } from "../../data/profile";

function formatJakartaTime(): string {
  return new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  })
    .format(new Date())
    .replace(/\./g, ":");
}

export function LiveClock() {
  const [time, setTime] = useState<string>(() => formatJakartaTime());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(formatJakartaTime());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col items-start gap-1.5 sm:items-end">
      <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F4F4F2]">
        <span
          aria-hidden="true"
          className={`h-2 w-2 rounded-full ${profile.available ? "bg-[#22C55E]" : "bg-[#FF3B00]"}`}
        />
        <span>{profile.availabilityLabel}</span>
      </div>
      <p className="font-mono text-xs tabular-nums tracking-[0.12em] text-[#A3A3A0]">
        {profile.location.toUpperCase()} · {time} WIB
      </p>
    </div>
  );
}
