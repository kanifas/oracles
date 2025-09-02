'use client'

import clsx from 'clsx'
import { FC, memo, useCallback } from 'react'
import { ExpertTeaserMobile } from '@/shared/ui'
import { ExpertService } from '@/shared/services'
import { useQuery } from '@tanstack/react-query'
import { TExpertsFilterState, IExpert } from '@/shared/types'
import { isOnline } from '@/shared/utils'

interface IProps {
  filterState?: TExpertsFilterState
  className?: string
  compact?: boolean
  expertButtonText?: string
}

const ExpertsListMobile: FC<IProps> = ({
  className = '',
  filterState = {
    speciality: null,
    category: null,
    tag: null
  },
  expertButtonText,
}) => {
  const fetchExpertsList = useCallback(async () => {
    try {
      const { data, status, statusText } = await ExpertService.getExperts()
      if (status === 200) {
        const expertsWithUniqueCategories = data.map(expert => ({
          ...expert,
          categories: Array.from(
            new Map(expert.categories.map(category => [category.id, category])).values()
          )
        }))
        return expertsWithUniqueCategories
      }
      throw new Error(`${status}: ${statusText}`)
    } catch (error) {
      return Promise.reject(error)
    }
  }, [])

  const {
    data: expertsList = [],
  } = useQuery({
    queryKey: ['expertsList'],
    queryFn: fetchExpertsList,
  })

  let filteredExpertsList = [...expertsList]

  if (filterState.speciality) {
    filteredExpertsList = filteredExpertsList.filter(({ speciality }) => speciality?.id.toString() === filterState.speciality)
  }

  if (filterState.category) {
    filteredExpertsList = filteredExpertsList.filter(({ categories }) => {
      return categories.some(({ id }) => id.toString() === filterState.category)
    })
  }

  filteredExpertsList = filteredExpertsList.sort((expertA: IExpert, /*expertB: IExpert*/) => {
    if (isOnline(expertA)) {
      return -1
    }
    return 0
  })

  return (
    <div className={clsx(`
      flex
      flex-col
      gap-4
    `,
      className
    )}>
      {filteredExpertsList.map((expert) => {
        return (
          <ExpertTeaserMobile
            key={expert.id}
            expert={expert}
            isOnline={isOnline(expert)}
            buttonText={expertButtonText}
          />
        )
      })}
    </div>
  )
}

export default memo(ExpertsListMobile)