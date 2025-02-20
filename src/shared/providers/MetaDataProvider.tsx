'use client'

import { createContext, FC } from 'react'
import { IMeta, IMetaError } from '@/shared/types'

interface IProps {
  value: IMeta | IMetaError
  children: React.ReactNode
}

export const ExpertsMetaDataContext = createContext<IMeta | IMetaError | null>(null)

export const ExpertsMetaDataProvider: FC<IProps> = ({ value, children }) => {
  return (
    <ExpertsMetaDataContext.Provider value={value}>
      {children}
    </ExpertsMetaDataContext.Provider>
  )
}
