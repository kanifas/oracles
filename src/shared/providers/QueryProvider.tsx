'use client'

import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { FC, ReactNode } from 'react'

const queryClient = new QueryClient()

interface IProps {
  children: ReactNode
}

const TanQueryProvider: FC<IProps> = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}

export default TanQueryProvider