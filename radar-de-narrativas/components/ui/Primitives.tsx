import { forwardRef, ReactNode, InputHTMLAttributes, TextareaHTMLAttributes, ButtonHTMLAttributes, HTMLAttributes } from 'react'

export const Card = ({ children, className = '', ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={`bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm ${className}`} {...props}>
    {children}
  </div>
)

export const Badge = ({ variant, children }: { variant: 'ataque' | 'apoio' | 'neutro' | 'alerta'; children?: ReactNode }) => {
  const styles = {
    ataque: 'bg-red-500/10 text-red-400 border-red-500/20',
    apoio: 'bg-green-500/10 text-green-400 border-green-500/20',
    neutro: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
    alerta: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  }
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[variant]}`}>
      {children}
    </span>
  )
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost'
  fullWidth?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', fullWidth, ...props }, ref) => {
    const base = "inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2"
    const variants = {
      primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm shadow-blue-500/20",
      outline: "border border-slate-700 bg-transparent hover:bg-slate-800 text-slate-300",
      ghost: "hover:bg-slate-800 text-slate-300",
    }
    const width = fullWidth ? "w-full" : ""

    return (
      <button ref={ref} className={`${base} ${variants[variant]} ${width} ${className}`} {...props} />
    )
  }
)
Button.displayName = "Button"

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className = '', ...props }, ref) => (
    <input
      ref={ref}
      className={`flex h-10 w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-600/50 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  )
)
Input.displayName = "Input"

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
    ({ className = '', ...props }, ref) => (
      <textarea
        ref={ref}
        className={`flex min-h-[120px] w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-600/50 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        {...props}
      />
    )
  )
  Textarea.displayName = "Textarea"
