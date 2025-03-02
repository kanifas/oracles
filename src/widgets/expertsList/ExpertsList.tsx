'use client'
import clsx from 'clsx'
import { FC, memo } from 'react'
import { ExpertTeaser } from '@/shared/ui'
import { ExpertService } from '@/shared/services'
import { useQuery } from '@tanstack/react-query'
import { TExpertsFilterState } from '@/shared/types'

interface IProps {
  filterState?: TExpertsFilterState
  className?: string
  compact?: boolean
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

const ExpertsList: FC<IProps> = ({
  className = '',
  compact = false,
  filterState = {
    speciality: null,
    category: null,
    tag: null
  },
}) => {
  const {
    data: expertsList = [],
    //isLoading,
    //isError: isExpertDataError,
    //isSuccess: isExpertDataSuccess
  } = useQuery({
    queryKey: ['expertsList'],
    queryFn: fetchExpertsList,
  })

  let filteredExpertsList = [...expertsList]
  console.log(filteredExpertsList);
  
  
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
      grid
      gap-4
    `,
      className
    )}>
      {filteredExpertsList.map(({
        id,
        name,
        photo,
        specialty,
        description,
      }) => {
        return (
          <ExpertTeaser
            key={id}
            id={id}
            name={name || ''}
            photo={photo}
            specialty={specialty}
            description={description}
            compact={compact}
          />
        )
      })}
    </div>
  )
}

export default memo(ExpertsList)
