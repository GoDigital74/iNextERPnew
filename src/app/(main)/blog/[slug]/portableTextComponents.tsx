import Image from "next/image";
import Link from "next/link";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { urlFor } from "@/sanity/lib/image";

export const postBodyComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="mb-6 text-[17px] leading-[1.85] text-ink-600">{children}</p>
    ),
    h1: ({ children, value }) => (
      <h2
        id={`heading-${value._key}`}
        className="mt-14 mb-5 scroll-mt-32 text-2xl font-bold leading-tight text-ink-900 md:text-3xl"
      >
        {children}
      </h2>
    ),
    h2: ({ children, value }) => (
      <h2
        id={`heading-${value._key}`}
        className="mt-14 mb-5 scroll-mt-32 text-2xl font-bold leading-tight text-ink-900 md:text-3xl"
      >
        {children}
      </h2>
    ),
    h3: ({ children, value }) => (
      <h3
        id={`heading-${value._key}`}
        className="mt-10 mb-4 scroll-mt-32 text-xl font-bold leading-snug text-ink-900 md:text-2xl"
      >
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="mt-8 mb-3 text-lg font-bold text-ink-900">{children}</h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-8 rounded-r-xl border-l-4 border-brand-500 bg-ink-50 py-4 pl-6 pr-4 text-lg italic leading-relaxed text-ink-700">
        {children}
      </blockquote>
    ),
  },
  list: {
    number: ({children}) => <ol className="mb-6 list-decimal space-y-3 pl-7 text-[17px] leading-relaxed text-ink-600 marker:font-bold marker:text-brand-600">{children}</ol>,
    bullet: ({ children }) => (
      <ul className="mb-6 flex flex-col gap-3">{children}</ul>
    ),
  },
  listItem: {
    number: ({children}) => <li className="list-item pl-1">{children}</li>,
    bullet: ({ children }) => (
      <li className="flex gap-3 text-[17px] leading-relaxed text-ink-600">
        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
        <span>{children}</span>
      </li>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-bold text-ink-900">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ children, value }) => {
      const href: string = value?.href || "#";
      const isExternal = /^https?:\/\//.test(href);
      return (
        <Link
          href={href}
          className="font-semibold text-brand-600 underline decoration-brand-300 decoration-2 underline-offset-2 transition-colors hover:text-brand-700"
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
        >
          {children}
        </Link>
      );
    },
  },
  types: {
    comparisonTable: ({value}) => {
      const lines = String(value.data || "").trim().split(/\r?\n/)
      const delimiter = lines[0].includes("\t") ? "\t" : "|"
      const rows: (string | import("@portabletext/types").PortableTextBlock)[][] =
        value.rows ?? lines.map(line => line.split(delimiter))
      const renderCell = (cell: typeof rows[number][number]) => typeof cell === "string" ? cell :
        <PortableText value={[cell]} components={{marks: postBodyComponents.marks}} />
      return <div tabIndex={0} role="region" aria-label="Comparison table" className="my-8 max-w-full overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full border-collapse text-left text-base">
          <thead className="bg-brand-600 text-white"><tr>{rows[0]?.map((cell,i) =>
            <th key={i} scope="col" className="min-w-36 border border-slate-200 p-3">{renderCell(cell)}</th>)}</tr></thead>
          <tbody>{rows.slice(1).map((row,r) => <tr key={r} className="even:bg-slate-50">
            {row.map((cell,c) => <td key={c} className="border border-slate-200 p-3 align-top first:font-semibold">{renderCell(cell)}</td>)}
          </tr>)}</tbody>
        </table>
      </div>
    },
    image: ({ value }) => {
      if (!value?.asset) return null;
      return (
        <span className="my-8 block overflow-hidden rounded-2xl border border-ink-150 shadow-[var(--shadow-card)]">
          <Image
            src={urlFor(value).width(1400).url()}
            alt={value.alt || ""}
            width={1400}
            height={800}
            className="h-auto w-full object-contain"
            sizes="(min-width: 1024px) 720px, 100vw"
          />
        </span>
      );
    },
  },
};
