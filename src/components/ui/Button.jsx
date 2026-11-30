export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 px-6 py-2 rounded-full font-semibold text-sm transition-colors duration-200 disabled:opacity-50 cursor-pointer'
  const variants = {
    primary: 'bg-gold hover:bg-gold-hover text-white',
    outline: 'border border-gold text-gold hover:bg-gold hover:text-white',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
  }
  return (
    <button className={`${base} ${variants[variant] ?? ''} ${className}`} {...props}>
      {children}
    </button>
  )
}
