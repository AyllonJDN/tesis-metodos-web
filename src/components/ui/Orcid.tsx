export function Orcid({ id, className }: { id: string; className?: string }) {
  return (
    <a
      href={`https://orcid.org/${id}`}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-1.5 text-[12px] tracking-wide text-eyebrow underline-offset-4 hover:underline ${className ?? ''}`}
    >
      <span aria-hidden="true" className="flex size-4 items-center justify-center rounded-full bg-[#a6ce39] text-[8px] font-bold text-[#020e2b]">
        iD
      </span>
      ORCID {id}
    </a>
  )
}
