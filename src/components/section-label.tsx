export function SectionLabel({
  number,
  label,
  id,
  numberClassName = "text-ink-muted",
}: {
  number: string;
  label: string;
  id: string;
  numberClassName?: string;
}) {
  return (
    <div className="flex w-full items-center gap-4 pb-4">
      <p
        className={`font-atkinson text-[14px] leading-[normal] font-medium whitespace-nowrap ${numberClassName}`}
      >
        {number}
      </p>
      <h2
        id={id}
        className="font-epilogue text-[12px] leading-[normal] font-bold tracking-[4.8px] whitespace-nowrap text-ink uppercase"
      >
        {label}
      </h2>
      <div aria-hidden className="h-px min-w-4 flex-1 bg-line" />
    </div>
  );
}
