interface BadgeProps {
  text: string
  variant: 'success' | 'neutral'
}

const variantStyles: Record<BadgeProps['variant'], string> = {
  success: 'bg-green-100 text-green-800 border-green-200',
  neutral: 'bg-gray-100 text-gray-800 border-gray-200',
}

export default function Badge({ text, variant }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${variantStyles[variant]}`}
    >
      {text}
    </span>
  )
}
