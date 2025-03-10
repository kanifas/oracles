'use client'

import clsx from 'clsx'
import { FC, memo, useCallback, useEffect, useRef, useState } from 'react'
import { ExpertTeaser, ExpertTeaserMobile } from '@/shared/ui'
import { ExpertService } from '@/shared/services'
import { useQuery } from '@tanstack/react-query'
import { TExpertsFilterState } from '@/shared/types'
import Image from 'next/image'
import arrowLeft from '@/shared/assets/images/arrow-left.svg'
import arrowRight from '@/shared/assets/images/arrow-right.svg'

interface IProps {
  filterState?: TExpertsFilterState
  className?: string
  compact?: boolean
  direction?: 'row' | 'col'
  expertButtonText?: string
  cardType?: 'horizontal' | 'vertical'
  interactive?: boolean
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
  cardType = 'horizontal',
  interactive = false
}) => {
  const [maxItemsCount, setMaxItemsCount] = useState(3)
  const animateFrameRef = useRef<HTMLDivElement | null>(null)
  const step = useRef(0)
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
    <div className="relative">
      <Image
        alt=""
        style={{top:-70}}
        className={clsx('absolute left-0 cursor-pointer', !interactive && 'hidden')}
        src={arrowLeft}
        width={50} height={50}
        onClick={onLeftClick}
      />
      <Image
        alt=""
        style={{top:-70}}
        className={clsx('absolute right-0 cursor-pointer', !interactive && 'hidden')}
        src={arrowRight}
        width={50} height={50}
        onClick={onRightClick}
      />
      <div className="overflow-hidden">
        <div
          ref={animateFrameRef}
          style={{transition: 'all 0.2s ease-in'}}
          className={clsx(`md:flex gap-5 hidden`,
            direction === 'row' ? 'flex-row flex-nowrap' : 'flex-col',
            className
          )}
        >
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
      </div>
      
      {/* Mobile */}
      <div className={clsx(`flex flex-col gap-4 md:hidden`,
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
    </div>
  )
}

export default memo(ExpertsList)
