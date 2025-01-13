'use client'
import { FC, ReactNode } from 'react'
import { SWRConfig } from 'swr'

interface IProps {
  children: ReactNode
}

export const SWRProvider:FC<IProps> = ({ children }) => {
  return <SWRConfig>{children}</SWRConfig>
}

export default SWRProvider