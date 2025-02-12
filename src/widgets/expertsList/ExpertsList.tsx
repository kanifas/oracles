'use client'
import clsx from 'clsx'
import { FC, memo } from 'react'
import { ExpertTeaser } from '@/shared/ui'
import { ExpertService } from '@/shared/services'
import { useQuery } from '@tanstack/react-query'

interface IProps {
  className?: string
  compact?: boolean
  tags?: string[]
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

const Experts: FC<IProps> = ({
  className = '',
  compact = false,
  //tags = [],
}) => {
  const {
    data,
    // isLoading,
    //isError: isExpertDataError,
    //isSuccess: isExpertDataSuccess
  } = useQuery({
    queryKey: ['expertsList'],
    queryFn: fetchExpertsList,
  })

  return (
    <div className={clsx(`
      grid
      gap-4
    `,
      className
    )}>
      {data?.map(({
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

export default memo(Experts)
