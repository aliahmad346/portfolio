import Link from 'next/link'

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top bar */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-slate-600 hover:text-blue-600 transition-colors text-sm font-medium flex items-center gap-2"
        >
          ← Back to Portfolio
        </Link>
        <a
          href="/resume.pdf"
          download
          className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          Download PDF
        </a>
      </div>

      {/* PDF viewer */}
      <div className="flex-1 p-4">
        <iframe
          src="/resume.pdf"
          className="w-full h-full rounded-xl shadow-sm border border-slate-200"
          style={{ minHeight: 'calc(100vh - 80px)' }}
          title="Ali Ahmad Resume"
        />
      </div>
    </div>
  )
}
