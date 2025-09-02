'use client'

import clsx from 'clsx'
import { FC, memo, useCallback, useRef } from 'react'
import { ExpertTeaser, ExpertTeaserMobile, Icon } from '@/shared/ui'
import { ExpertService } from '@/shared/services'
import { useQuery } from '@tanstack/react-query'
import { TExpertsFilterState } from '@/shared/types'
import { isOnline } from '@/shared/utils'

interface IProps {
  filterState?: TExpertsFilterState
  className?: string
  compact?: boolean
  direction?: 'row' | 'col'
  expertButtonText?: string
  cardType?: 'horizontal' | 'vertical'
  interactive?: boolean
  title?: string
  onlineOnly?: boolean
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
  cardType = 'horizontal',
  interactive = false,
  title = 'Эксперты',
  onlineOnly = false,
}) => {
  const animateFrameRef = useRef<HTMLDivElement | null>(null)
  const step = useRef(0)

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
  }, []);

  const {
    data: expertsList = [],
    //isLoading,
    //isError: isExpertDataError,
    //isSuccess: isExpertDataSuccess
  } = useQuery({
    queryKey: ['expertsList'],
    queryFn: fetchExpertsList,
    refetchInterval: 10000
  })

  const onLeftClick = useCallback(() => {
    if (!animateFrameRef.current) {
      return
    }
    if (step.current < 1) {
      return
    }
    step.current--
    const shift = (328 + 20) * step.current
    //step
    animateFrameRef.current.style.transform = `translateX(-${shift}px)`
  }, [])

  const onRightClick = useCallback(() => {
    if (!animateFrameRef.current) {
      return
    }
    if (step.current > animateFrameRef.current.childElementCount - 4) {
      return
    }
    step.current++
    const shift = (328 + 20) * step.current
    //step
    animateFrameRef.current.style.transform = `translateX(-${shift}px)`
  }, [])

  let filteredExpertsList = [...expertsList]

  if (filterState.speciality) {
    filteredExpertsList = filteredExpertsList.filter(({ speciality }) => speciality?.id.toString() === filterState.speciality)
  }

  if (filterState.category) {
    filteredExpertsList = filteredExpertsList.filter(({ categories }) => {
      return categories.some(({ id }) => id.toString() === filterState.category)
    })
  }

  if (onlineOnly) {
    filteredExpertsList = filteredExpertsList.filter(expert => isOnline(expert))
  } else {
    filteredExpertsList = filteredExpertsList.toSorted((expertA, expertB) => {
      if (isOnline(expertA) && !isOnline(expertB)) {
        return -1
      } else if (!isOnline(expertA) && isOnline(expertB)) {
        return +1
      } else {
        return 0
      }
    })
  }


  return (
    <div className={className}>
      {interactive && (
        <div className="hidden md:flex justify-between items-center text-center w-full" style={{marginBottom: 22, marginTop: 22}}>
          <div>
            {filteredExpertsList.length > 3 && (
              <Icon
                className="cursor-pointer"
                type='arrowLeft'
                onClick={onLeftClick}
              />
            )}
          </div>
          <h2
            className="text-2xl md:text-[28px] font-serif"
            style={{ marginTop: 0, marginBottom: 0 }}
          >
            {title}
          </h2>
          <div>
            {filteredExpertsList.length > 3 && (
              <Icon
                className="cursor-pointer"
                type='arrowRight'
                onClick={onRightClick}
              />
            )}
          </div>
        </div>
      )}

      <div className="overflow-hidden">
        <div
          ref={animateFrameRef}
          style={{transition: 'all 0.2s ease-in'}}
          className={clsx(`md:flex justify-between gap-5 hidden`,
            direction === 'row' ? 'flex-row flex-nowrap' : 'flex-col',
          )}
        >
          {filteredExpertsList.map(expert => {
            return (
              <ExpertTeaser
                key={expert.id}
                expert={expert}
                isOnline={isOnline(expert)}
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
      </div>

      {/* Mobile */}
      <div className={clsx(`flex flex-col gap-4 mt-4 md:hidden`,
        className
      )}>
        <h2 className="text-xl font-serif">
          {title}
        </h2>
        {filteredExpertsList.map((expert) => {
          return (
            <ExpertTeaserMobile
              key={expert.id}
              expert={expert}
              isOnline={isOnline(expert)}
              inlineButton={direction !== 'row'}
              buttonText={expertButtonText}
            />
          )
        })}
      </div>
    </div>
  )
}

export default memo(ExpertsList)