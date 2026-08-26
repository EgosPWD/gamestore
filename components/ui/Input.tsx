interface InputProps {
  name: string
  label: string
  type?: string
  defaultValue?: string | number
  required?: boolean
  error?: string
  min?: string | number
  max?: string | number
  step?: string | number
  placeholder?: string
}

export default function Input({
  name,
  label,
  type = 'text',
  defaultValue,
  required,
  error,
  min,
  max,
  step,
  placeholder,
}: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-sm font-medium text-slate-300">
        {label}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
        min={min}
        max={max}
        step={step}
        placeholder={placeholder}
        className={`rounded-lg border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-800/80 border-slate-700 text-slate-100 placeholder:text-slate-500 ${
          error ? 'border-red-500' : 'border-slate-700'
        }`}
      />
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  )
}
