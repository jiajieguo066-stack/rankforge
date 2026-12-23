import { brand } from "@/config/brand";
import { cn } from "@/lib/utils";

export function Logo({ className, markOnly = false }: { className?: string; markOnly?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden className="shrink-0">
        <rect width="30" height="30" rx="9" fill="#1f7a4d" />
        <path d="M8 20.5 15 8.5l7 12" fill="none" stroke="#ffffff" strokeWidth="1.8" />
        <path d="M11.2 16.2h7.6" stroke="#f3c56b" strokeWidth="1.8" />
      </svg>
      {!markOnly && <span className="text-[16px] font-extrabold tracking-[-0.04em]">{brand.name}</span>}
    </span>
  );
}
