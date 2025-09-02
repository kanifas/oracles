'use client'

import { FC } from 'react'

interface IProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const LoadingSpinner: FC<IProps> = ({
  size = 'md',
  className = ''
}) => {
  const sizeClasses = {
    sm: 'h-6 w-6 border-b-2',
    md: 'h-8 w-8 border-b-2',
    lg: 'h-12 w-12 border-b-2'
  }

  return (
    <div className={`
      flex
      justify-center
      items-center
      ${className}
    `}>
      <div className={`
        animate-spin
        rounded-full
        ${sizeClasses[size]}
        border-blue-600
      `}/>
    </div>
  )
}

export default LoadingSpinner
