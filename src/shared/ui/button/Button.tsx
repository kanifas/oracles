import clsx from 'clsx'
import { FC, ReactNode } from 'react'

interface IProps {
  children: ReactNode
  className?: string
  disabled?: boolean
  animated?: boolean
  secondary?: boolean
  compact?: boolean
  inline?: boolean
}

const Button: FC<IProps> = ({
  children,
  className = '',
  disabled,
  // animated,
  secondary,
  compact,
  inline
}) => {
  return (
    <div className={clsx(`
      rounded-3xl
      text-white
      whitespace-nowrap
      text-center
      box-border
      leading-none`,

      className,

      !disabled && 'cursor-pointer',
      disabled && 'opacity-50 cursor-default',
      secondary ? 'bg-brand-black' : 'bg-sienna',
      compact ? 'p-3' : 'p-4',
      inline && 'inline-block align-middle'
    )}>
      {children}
    </div>
  )
}

export default Button
