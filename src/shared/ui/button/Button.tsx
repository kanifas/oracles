import clsx from 'clsx'
import { FC, ReactNode } from 'react'
import Link from 'next/link'

interface IProps {
  children: ReactNode
  className?: string
  disabled?: boolean
  animated?: boolean
  secondary?: boolean
  compact?: boolean
  inline?: boolean
  href?: string
}

interface IWrapperProps {
  children: ReactNode
}

const Button: FC<IProps> = ({
  children,
  className = '',
  disabled,
  // animated,
  secondary,
  compact,
  inline,
  href = ''

}) => {
  const button = <div className={clsx(`
    rounded-3xl
    text-white
    whitespace-nowrap
    text-center
    box-border
    leading-none`,

    !disabled && 'cursor-pointer',
    disabled && 'opacity-50 cursor-default',
    secondary ? 'bg-brand-black' : 'bg-sienna',
    compact ? 'p-3' : 'p-4',
    inline && 'inline-block align-middle',

    className,
  )}>
    {children}
</div>

  return href ? <Link href={href}>{button}</Link> : button
}

export default Button
