import type { LucideIcon } from "lucide-react";

interface WorkbenchIntroProps {
  eyebrow: string;
  title: React.ReactNode;
  description: React.ReactNode;
  icon: LucideIcon;
}

export default function WorkbenchIntro({
  eyebrow,
  title,
  description,
  icon: Icon,
}: WorkbenchIntroProps) {
  return (
    <div className="mb-8 max-w-4xl md:mb-10">
      <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground shadow-sm">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Icon className="h-3 w-3" />
        </span>
        {eyebrow}
      </div>
      <h1 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.4rem]">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
        {description}
      </p>
    </div>
  );
}
