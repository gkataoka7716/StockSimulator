import Link from "next/link";

type ModeCardProps = {
  icon: string;
  title: string;
  description: string;
  href: string;
  actionLabel: string;
  variant: "random" | "manual";
};

export default function ModeCard({
  icon,
  title,
  description,
  href,
  actionLabel,
  variant,
}: ModeCardProps) {
  const actionVariantClass =
    variant === "random" ? "bg-[#0878e8]" : "bg-[#06b98e]";

  return (
    <article className="grid grid-cols-[auto_1fr] items-start gap-4 rounded-2xl border border-[#dce3ee] bg-white p-6 shadow-[0_12px_32px_rgb(34_49_82_/_6%)]">
      <span className="text-4xl leading-none" aria-hidden="true">{icon}</span>
      <div>
        <h2 className="m-0 text-[21px]">{title}</h2>
        <p className="mb-0 mt-[10px] leading-[1.7] text-[#788398]">{description}</p>
      </div>
      <Link
        className={`col-span-full rounded-full px-[18px] py-3 text-center font-bold text-white no-underline focus-visible:outline-[3px] focus-visible:outline-[#172033] focus-visible:outline-offset-[3px] ${actionVariantClass}`}
        href={href}
      >
        {actionLabel}
      </Link>
    </article>
  );
}
