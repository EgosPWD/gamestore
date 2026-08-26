interface BadgeProps {
  text: string
  variant: 'success' | 'neutral'
}

const variantStyles: Record<BadgeProps['variant'], string> = {
  success: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  neutral: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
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
