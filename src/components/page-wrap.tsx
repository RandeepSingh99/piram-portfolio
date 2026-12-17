import type { ReactNode } from "react";

export function PageWrap({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={["mx-auto w-full px-5 md:px-8 xl:max-w-[1152px] xl:px-0", className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
