function FormField({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  multiline = false,
  rows = 4,
  error,
}) {
  const sharedProps = {
    value,
    onChange: (event) => onChange(event.target.value),
    placeholder,
    className: `form-input ${error ? 'border-red-500 focus:border-red-500' : ''}`,
  }

  return (
    <label className="space-y-2">
      {label ? (
        <span className="text-sm font-medium text-[var(--text-primary)]">{label}</span>
      ) : null}
      {multiline ? (
        <textarea {...sharedProps} rows={rows} />
      ) : (
        <input {...sharedProps} type={type} />
      )}
      {error ? <span className="text-sm text-red-500">{error}</span> : null}
    </label>
  )
}

export default FormField
