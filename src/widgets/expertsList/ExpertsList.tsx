'use client'

import clsx from 'clsx'
import { FC, memo, useEffect, useState } from 'react'
import { ExpertTeaser, ExpertTeaserMobile } from '@/shared/ui'
import { ExpertService } from '@/shared/services'
import { useQuery } from '@tanstack/react-query'
import { TExpertsFilterState } from '@/shared/types'

interface IProps {
  filterState?: TExpertsFilterState
  className?: string
  compact?: boolean
  direction?: 'row' | 'col'
  expertButtonText?: string
  cardType?: 'horizontal' | 'vertical'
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
  direction = 'col',
  filterState = {
    speciality: null,
    category: null,
    tag: null
  },
  expertButtonText,
  cardType = 'horizontal'
}) => {
  const [maxItemsCount, setMaxItemsCount] = useState(3)
  const {
    data: expertsList = [],
    //isLoading,
    //isError: isExpertDataError,
    //isSuccess: isExpertDataSuccess
  } = useQuery({
    queryKey: ['expertsList'],
    queryFn: fetchExpertsList,
  })

  useEffect(() => {
    if (window.innerWidth > 790) {
      setMaxItemsCount(Infinity)
    }
  }, [])

  let filteredExpertsList = [...expertsList]

  console.log(filteredExpertsList)
  
  if (filterState.speciality) {
    filteredExpertsList = filteredExpertsList.filter(({ specialty }) => specialty?.id.toString() === filterState.speciality)
  }

  if (filterState.category) {
    filteredExpertsList = filteredExpertsList.filter(({ categories }) => {
      return categories.some(({ id }) => id.toString() === filterState.category)
    })
  }

  return (
    <>
      <div className={clsx(`md:flex gap-5 hidden`,
        direction === 'row' ? 'flex-row flex-nowrap' : 'flex-col',
        className
      )}>
        {filteredExpertsList.slice(0, maxItemsCount).map(({
          id,
          name,
          specialty,
          description,
          avatar,
        }) => {
          return (
            <ExpertTeaser
              key={id}
              id={id}
              name={name || ''}
              avatar={avatar ? `data:image/jpg;base64,${avatar}` : null}
              specialty={specialty}
              description={description}
              className={clsx(
                direction === 'row' && 'md:flex-col',
                direction === 'row' && 'md:min-w-[328px]'
              )}
              inlineButton={direction !== 'row'}
              buttonText={expertButtonText}
              type={cardType}
            />
          )
        })}
      </div>
      
      <div className={clsx(`flex flex-col gap-5 md:hidden`,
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
              inlineButton={direction !== 'row'}
              buttonText={expertButtonText}
            />
          )
        })}
      </div>
    </>
  )
}

export default memo(ExpertsList)
