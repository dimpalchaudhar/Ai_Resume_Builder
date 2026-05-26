import TemplateCard from '@/components/templates/TemplateCard'
import TemplateEmptyState from '@/components/templates/TemplateEmptyState'
import TemplateSkeletonGrid from '@/components/templates/TemplateSkeletonGrid'

function TemplateGrid({
  templates,
  selectedTemplateId,
  loading,
  onPreviewTemplate,
  onUseTemplate,
  onResetFilters,
}) {
  if (loading) {
    return <TemplateSkeletonGrid />
  }

  if (!templates.length) {
    return <TemplateEmptyState onReset={onResetFilters} />
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {templates.map((template) => (
        <TemplateCard
          key={template.id}
          template={template}
          selected={selectedTemplateId === template.id}
          onPreview={onPreviewTemplate}
          onUse={onUseTemplate}
        />
      ))}
    </div>
  )
}

export default TemplateGrid
