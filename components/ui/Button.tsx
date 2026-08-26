import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'danger'
type ButtonType = 'button' | 'submit' | 'reset'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  type?: ButtonType
  children: ReactNode
}

const variantStyles: Record<Variant, string> = {
  primary: 'bg-blue-600 text-white hover:bg-blue-500 focus:ring-blue-500',
  secondary: 'bg-slate-800 text-slate-300 hover:bg-slate-700 focus:ring-slate-600',
  danger: 'bg-red-600/80 text-white hover:bg-red-500 focus:ring-red-500',
}

export default function Button({
  variant = 'primary',
  type = 'submit',
  children,
  className = '',
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none'
  const variantClass = variantStyles[variant]
  return (
    <button type={type} className={`${base} ${variantClass} ${className}`} {...props}>
      {children}
    </button>
  )
}
