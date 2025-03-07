'use client'

import clsx from 'clsx'
import { FC, memo, /*useEffect, useState*/ } from 'react'
import { ExpertTeaserMobile } from '@/shared/ui'
import { ExpertService } from '@/shared/services'
import { useQuery } from '@tanstack/react-query'
import { TExpertsFilterState } from '@/shared/types'

interface IProps {
  filterState?: TExpertsFilterState
  className?: string
  compact?: boolean
  expertButtonText?: string
}

const fetchExpertsList = async () => {
  try {
    const { data, status, statusText } = await ExpertService.getExperts()
    if (status === 200) {
      return data
    }
    throw new Error(`${status}: ${statusText}`)
  } catch (error) {
    return Promise.reject(error)
  }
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
  const {
    data: expertsList = [],
  } = useQuery({
    queryKey: ['expertsList'],
    queryFn: fetchExpertsList,
  })

  let filteredExpertsList = [...expertsList]
  
  if (filterState.speciality) {
    filteredExpertsList = filteredExpertsList.filter(({ specialty }) => specialty?.id.toString() === filterState.speciality)
  }

  if (filterState.category) {
    filteredExpertsList = filteredExpertsList.filter(({ categories }) => {
      return categories.some(({ id }) => id.toString() === filterState.category)
    })
  }
  
  return (
    <div className={clsx(`
      flex
      flex-col
      gap-4
    `,
      className
    )}>
      {filteredExpertsList.slice(0, 3).map(({
        id,
        name,
        specialty,
        description,
        avatar,
      }) => {
        return (
          <ExpertTeaserMobile
            key={id}
            id={id}
            name={name || ''}
            avatar={avatar ? `data:image/jpg;base64,${avatar}` : null}
            specialty={specialty}
            description={description}
            buttonText={expertButtonText}
          />
        )
      })}
    </div>
  )
}

export default memo(ExpertsListMobile)
