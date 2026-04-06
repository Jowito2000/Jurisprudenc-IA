export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-narrow py-12">
      <article className="prose-legal">
        {children}
      </article>
    </div>
  )
}
