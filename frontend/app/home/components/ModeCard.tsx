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
}: ModeCardProps) {
  return (
    <article className="grid grid-cols-[auto_1fr] items-start gap-4 rounded-2xl border border-[#F5C451] bg-black p-6">
      <span className="text-4xl leading-none text-[#F5C451]" aria-hidden="true">
        {icon}
      </span>
      <div>
        <h2 className="m-0 text-[21px] text-white">{title}</h2>
        <p className="mb-0 mt-[10px] leading-[1.7] text-white">{description}</p>
      </div>
      <Link
        className="col-span-full rounded-full border border-[#F5C451] bg-[#F5C451] px-[18px] py-3 text-center font-bold text-black no-underline transition-colors hover:bg-black hover:text-[#F5C451] focus-visible:outline-[3px] focus-visible:outline-[#F5C451] focus-visible:outline-offset-[3px]"
        href={href}
      >
        {actionLabel}
      </Link>
    </article>
  );
}
