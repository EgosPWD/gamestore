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
      <label htmlFor={name} className="text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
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
        className={`rounded-md border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  )
}
