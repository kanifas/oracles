'use client'

import { createContext, FC, ReactNode } from 'react'
import { TExpertsMetaData } from '@/shared/types'

interface IProps {
  children: ReactNode
  value: TExpertsMetaData
}

export const ExpertsMetaDataContext = createContext<TExpertsMetaData>(null)

export const ExpertsMetaDataProvider: FC<IProps> = ({ value, children }) => {
  return (
    <ExpertsMetaDataContext.Provider value={value}>
      {children}
    </ExpertsMetaDataContext.Provider>
  )
}
