export function LegalPage({
  title,
  body,
}: {
  title: string
  body: string[]
}) {
  return (
    <main className="min-h-screen bg-white py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-4xl font-bold text-navy">{title}</h1>
        <div className="space-y-4 text-base leading-7 text-gray-600">
          {body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </main>
  )
}
