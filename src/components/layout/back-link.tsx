import Link from "next/link";

type BackLinkProps = {
  href?: string;
};

export function BackLink({ href = "/" }: BackLinkProps) {
  return (
    <Link
      href={href}
      aria-label="Indietro"
      title="INDIETRO"
      className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full text-3xl leading-none text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700"
    >
      ←
      <span className="pointer-events-none absolute left-full ml-2 whitespace-nowrap rounded-md bg-slate-700 px-2.5 py-1 text-xs font-bold tracking-wide text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        INDIETRO
      </span>
    </Link>
  );
}
