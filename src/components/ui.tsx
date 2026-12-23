import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, InputHTMLAttributes, TextareaHTMLAttributes } from "react";

export function Button({
  className,
  variant = "primary",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "danger" }) {
  const styles = {
    primary: "bg-forest text-white hover:bg-[#16633e] shadow-[0_8px_18px_-10px_rgba(31,122,77,0.8)]",
    secondary: "bg-white text-ink border border-line hover:bg-paper-2",
    ghost: "bg-transparent text-ink-soft hover:bg-paper-2",
    danger: "bg-[#b42318] text-white hover:bg-[#912018]",
  }[variant];
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition disabled:opacity-50",
        styles,
        className,
      )}
      {...props}
    />
  );
}

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("rounded-[22px] bg-card hairline", className)}>{children}</div>;
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "w-full rounded-2xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-forest",
        props.className,
      )}
    />
  );
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cn(
        "w-full rounded-2xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-forest",
        props.className,
      )}
    />
  );
}

export function Badge({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "good" | "warn" | "copper" }) {
  const map = {
    neutral: "bg-paper-2 text-ink-soft",
    good: "bg-forest-soft text-forest",
    warn: "bg-[#fff4df] text-copper-deep",
    copper: "bg-[#fff1e4] text-coral",
  }[tone];
  return <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold", map)}>{children}</span>;
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-semibold text-muted">{label}</span>
      {children}
    </label>
  );
}
