'use client'

import { createContext, FC, ReactNode } from 'react'
import { IExpert } from '@/shared/types'

interface IProps {
  children: ReactNode
  value: IExpert[]
}

export const ExpertsContext = createContext<IExpert[]>([])

export const ExpertsProvider: FC<IProps> = ({ value, children }) => {
  return (
    <ExpertsContext.Provider value={value}>
      {children}
    </ExpertsContext.Provider>
  )
}
