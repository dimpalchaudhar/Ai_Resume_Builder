import { useLayoutEffect, useRef, useState } from 'react'
import SectionCard from '@/components/layout/SectionCard'
import PdfResumeTemplate from '@/components/preview/PdfResumeTemplate'
import { downloadPDF } from '@/lib/exportPdf'
import {
  calculatePdfFitScale,
  measurePdfAvailableArea,
  PDF_PAGE_HEIGHT_PX,
  PDF_PAGE_WIDTH_PX,
} from '@/lib/pdfLayout'
import { useResume } from '@/context/ResumeContext'

function ResumePreviewPanel() {
  const { currentResume } = useResume()
  const [isExporting, setIsExporting] = useState(false)
  const [exportError, setExportError] = useState('')
  const viewportRef = useRef(null)
  const contentRef = useRef(null)
  const [previewScale, setPreviewScale] = useState(1)
  const [contentScale, setContentScale] = useState(1)

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) {
      return undefined
    }

    const updatePreviewScale = () => {
      const availableWidth = Math.max(viewport.clientWidth - 32, 280)
      setPreviewScale(Math.min(1, availableWidth / PDF_PAGE_WIDTH_PX))
    }

    updatePreviewScale()
    const observer = new ResizeObserver(updatePreviewScale)
    observer.observe(viewport)

    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    const previewCanvas = contentRef.current
    if (!previewCanvas) {
      return undefined
    }

    const updateContentScale = () => {
      const templateNode = previewCanvas.querySelector('#pdf-resume-template')
      const documentNode = previewCanvas.querySelector('#pdf-resume-document')

      if (!templateNode || !documentNode) {
        setContentScale(1)
        return
      }

      const availableArea = measurePdfAvailableArea(templateNode)
      setContentScale(calculatePdfFitScale(documentNode, availableArea.width, availableArea.height))
    }

    updateContentScale()

    const documentNode = previewCanvas.querySelector('#pdf-resume-document')
    const observer = new ResizeObserver(updateContentScale)

    if (documentNode) {
      observer.observe(documentNode)
    }

    return () => observer.disconnect()
  }, [currentResume])

  async function handleExport() {
    const previewCanvas = contentRef.current

    try {
      setIsExporting(true)
      setExportError('')
      previewCanvas?.setAttribute('data-exporting', 'true')

      await downloadPDF(
        'pdf-resume-template',
        `${currentResume.personal.fullName || 'resume'}-resume.pdf`,
      )
    } catch (error) {
      setExportError(error.message || 'Unable to generate the PDF right now.')
    } finally {
      previewCanvas?.removeAttribute('data-exporting')
      setIsExporting(false)
    }
  }

  return (
    <SectionCard
      title="Resume Preview"
      description="What you see here is what downloads - A4 layout, print-ready styling, and your selected template."
      actions={
        <button
          type="button"
          onClick={handleExport}
          className="rounded-full bg-[linear-gradient(135deg,var(--brand),var(--brand-strong))] px-4 py-2 text-sm font-semibold text-white shadow-[0_18px_36px_rgba(230,126,34,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70"
          disabled={isExporting}
        >
          {isExporting ? 'Preparing PDF...' : 'Download PDF'}
        </button>
      }
    >
      {exportError ? (
        <div className="mb-4 rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-700 dark:bg-red-900/80 dark:text-red-200">
          {exportError}
        </div>
      ) : null}

      <div ref={viewportRef} className="resume-preview-viewport">
        <div
          className="resume-preview-scaler"
          style={{
            width: `${PDF_PAGE_WIDTH_PX * previewScale}px`,
            height: `${PDF_PAGE_HEIGHT_PX * previewScale}px`,
          }}
        >
          <div
            ref={contentRef}
            className="resume-preview-canvas"
            style={{
              width: `${PDF_PAGE_WIDTH_PX}px`,
              transform: `scale(${previewScale})`,
              transformOrigin: 'top left',
            }}
          >
            <PdfResumeTemplate resume={currentResume} contentScale={contentScale} />
          </div>
        </div>
      </div>
    </SectionCard>
  )
}

export default ResumePreviewPanel
