'use client'
import clsx from 'clsx'
import { FC, memo } from 'react'
import { ExpertTeaser } from '@/shared/ui'
import { ExpertService } from '@/shared/services'
import { useQuery } from '@tanstack/react-query'
import { TFilterState } from '@/shared/types'

interface IProps {
  className?: string
  compact?: boolean
  filterState?: TFilterState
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
    specialities: [],
    categories: [],
  },
}) => {
  const {
    data = [],
    //isLoading,
    //isError: isExpertDataError,
    //isSuccess: isExpertDataSuccess
  } = useQuery({
    queryKey: ['expertsList'],
    queryFn: fetchExpertsList,
  })
console.log(data)

  let filteredData = [...data]
  
  if (filterState.specialities.length > 0) {
    filteredData = filteredData.filter(({ specialty }) => {
      if (!specialty) return false;
      return filterState.specialities.find(filterSpeciality => specialty.name === filterSpeciality.name)
    })
  }

  if (filterState.categories.length > 0) {
    const s1 = new Set(filterState.categories.map(item => item.name))
    filteredData = filteredData.filter(({ categories }) => {
      const s2 = new Set(categories.map(item => item.name))
      return s1.intersection(s2).size > 0
    })
  }
  
  return (
    <div className={clsx(`
      grid
      gap-4
    `,
      className
    )}>
      {filteredData.map(({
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
