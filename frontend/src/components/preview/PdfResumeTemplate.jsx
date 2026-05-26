import ResumeDocument from '@/components/preview/ResumeDocument'

function PdfResumeTemplate({ resume, contentScale = 1 }) {
  return (
    <div
      id="pdf-resume-template"
      className="pdf-safe pdf-export-template"
      data-theme="light"
      style={{
        '--pdf-content-scale': String(contentScale),
      }}
      aria-label="Resume preview"
    >
      <ResumeDocument resume={resume} id="pdf-resume-document" className="pdf-sheet" />
    </div>
  )
}

export default PdfResumeTemplate
