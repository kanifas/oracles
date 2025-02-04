"use client"
import clsx from 'clsx'
import { FC, MouseEventHandler, ReactNode, CSSProperties } from 'react'
import Link from 'next/link'

interface IProps {
  children: ReactNode
  className?: string
  disabled?: boolean
  animated?: boolean
  secondary?: boolean
  outlined?: boolean
  compact?: boolean
  inline?: boolean
  href?: string
  onClick?: MouseEventHandler
  style?: CSSProperties
}

const Button: FC<IProps> = ({
  children,
  className = '',
  disabled,
  outlined,
  // animated,
  secondary,
  compact,
  inline,
  href = '',
  onClick = () => {},
  style = {}
}) => {
  const button = <div
    onClick={onClick}
    className={clsx(`
      rounded-3xl
      whitespace-nowrap
      text-center
      box-border
      leading-none
      font-semibold
    `,
    !disabled && 'cursor-pointer',
    disabled && 'opacity-30 cursor-not-allowed',
    secondary
      ? (outlined ? 'border border-solid border-brand-violet text-brand-black' : 'bg-brand-violet text-white')
      : (outlined ? 'border border-solid border-brand-green text-brand-black' : 'bg-brand-green text-white')
    ,
    compact ? 'p-3 text-sm' : 'p-4 text-base',
    inline && 'inline-block align-middle px-5',

    className,
  )}
  style={style}
  >
    {children}
</div>

  return (
    href ? <Link href={href}>{button}</Link> : button
  )
}

export default Button
