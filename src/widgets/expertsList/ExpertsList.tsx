'use client'

import clsx from 'clsx'
import dayjs from 'dayjs'
import { FC, memo, useCallback, useRef } from 'react'
import { useQuery, /*useInfiniteQuery*/ } from '@tanstack/react-query'
import { useSearchParams } from 'next/navigation'
import { ExpertTeaser, ExpertTeaserMobile, Icon, /*LoadingSpinner*/ } from '@/shared/ui'
import { ExpertService } from '@/shared/services'
import { TExpertsFilterState } from '@/shared/types'
import { isOnline } from '@/shared/utils'
// import { useInfiniteScroll } from '@/shared/hooks/useInfiniteScroll'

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
  title = '',
  onlineOnly = false,
}) => {
  const searchParams = useSearchParams();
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
  } = useQuery({
    queryKey: ['expertsList'],
    queryFn: fetchExpertsList,
    refetchInterval: 10000
  })

  // const {
  //   data: expertsData,
  //   fetchNextPage,
  //   hasNextPage,
  //   isFetchingNextPage,
  //   isLoading,
  //   error,
  // } = useInfiniteQuery({
  //   queryKey: ['expertsInfinite', filterState],
  //   queryFn: async ({ pageParam = 1 }) => {
  //     try {
  //       const limit = 2;
  //       const { data, status, statusText } = await ExpertService.getExperts(pageParam, limit);
  //       if (status === 200) {
  //         console.log(`✅ Получено ${data.length} экспертов для страницы ${pageParam}`);
  //         return {
  //           experts: data,
  //           nextPage: pageParam + 1,
  //           hasMore: data.length === limit,
  //         };
  //       }
  //       throw new Error(`${status}: ${statusText}`);
  //     } catch (error) {
  //       console.error(`❌ Ошибка загрузки страницы ${pageParam}:`, error);
  //       return Promise.reject(error);
  //     }
  //   },
  //   refetchInterval: 10000,
  //   getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.nextPage : undefined,
  //   initialPageParam: 1,
  // })

  // const { setupObserver } = useInfiniteScroll(
  //   fetchNextPage,
  //   hasNextPage ?? false,
  //   isFetchingNextPage
  // )

  // Получаем всех загруженных экспертов
  // const loadedExperts = expertsData?.pages.flatMap(page => page.experts) || []


  let filteredExpertsList = [...expertsList] // это если использовать обычный useQuery (см выше закомментированный кусок)
  // let filteredExpertsList = [...loadedExperts] // это, если использовать автоподгрузку

  // Фильтруем по специальности
  if (filterState.speciality) {
    filteredExpertsList = filteredExpertsList.filter(({ speciality }) => speciality?.id.toString() === filterState.speciality)
  }

  // Фильтруем по категории
  if (filterState.category) {
    filteredExpertsList = filteredExpertsList.filter(({ categories }) => {
      return categories.some(({ id }) => id.toString() === filterState.category)
    })
  }

  if (onlineOnly) {
    //  Либо только те, кто онлайн
    filteredExpertsList = filteredExpertsList.filter(expert => isOnline(expert))
  } else {
    // Либо поднимаем в топ, кто онлайн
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

  // Убираем тех, у кого нет расписания,
  // а точнее, у кого нет ни одной записи в расписании, у которой end позже текущего времени
  filteredExpertsList = filteredExpertsList.filter(expert => {
    const actualScheduleRecord = expert.schedule.some(record => {
      return dayjs(record.end).isAfter(dayjs())
    });
    return actualScheduleRecord;
  });

  if (!searchParams.has('test')) {
    // Убираем всех тестовых
    filteredExpertsList = filteredExpertsList.filter(expert => {
      return !expert.name.toLocaleLowerCase().includes('test') && !expert.name.toLocaleLowerCase().includes('тест')
    });
  }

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
          {title && (
            <h2 className="text-2xl md:text-[28px] font-serif" style={{ marginTop: 0, marginBottom: 0 }}>
              {title}
            </h2>
          )}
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

      {/* Desktop */}
      <div className="overflow-hidden">
        <div
          ref={animateFrameRef}
          style={{transition: 'all 0.2s ease-in'}}
          className={clsx(`md:flex justify-between gap-5 hidden`,
            direction === 'row' ? 'flex-row flex-nowrap' : 'flex-col',
          )}
        >
          {filteredExpertsList.map((expert, /*index, array*/) => {
            // const isLastElement = index === array.length - 1;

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
              // <div
              //   key={expert.id}
              //   ref={isLastElement ? (element) => {
              //     if (element) {
              //       // Проверяем размеры элемента
              //       const rect = element.getBoundingClientRect();
              //       if (rect.width > 0 && rect.height > 0) {
              //         setupObserver(element);
              //       } else {
              //         // Используем ResizeObserver для отслеживания изменений размера
              //         const resizeObserver = new ResizeObserver((entries) => {
              //           for (const entry of entries) {
              //             if (entry.contentRect.width > 0 && entry.contentRect.height > 0) {
              //               console.log('✅ Элемент получил размеры, устанавливаем observer');
              //               setupObserver(element);
              //               resizeObserver.disconnect();
              //               break;
              //             }
              //           }
              //         });
              //         resizeObserver.observe(element);
              //       }
              //     }
              //   } : null}
              // >
              //   <ExpertTeaser
              //     expert={expert}
              //     isOnline={isOnline(expert)}
              //     className={clsx(
              //       direction === 'row' && 'md:flex-col',
              //       direction === 'row' && 'md:min-w-[328px]'
              //     )}
              //     inlineButton={direction !== 'row'}
              //     buttonText={expertButtonText}
              //     type={cardType}
              //   />
              // </div>
            )
          })}
        </div>
      </div>

      {/* Mobile */}
      <div className={clsx(`flex flex-col gap-4 mt-4 md:hidden`, className)}>
        <h2 className="text-xl font-serif">{title}</h2>
        {filteredExpertsList.map((expert, /*index, array*/) => {
          // const isLastElement = index === array.length - 1;

          return (
            <ExpertTeaserMobile
              key={expert.id}
              expert={expert}
              isOnline={isOnline(expert)}
              inlineButton={direction !== 'row'}
              buttonText={expertButtonText}
            />
            // <div
            //   key={expert.id}
            //   ref={isLastElement ? (element) => {
            //     if (element) {
            //       // Проверяем размеры элемента
            //       const rect = element.getBoundingClientRect();
            //       if (rect.width > 0 && rect.height > 0) {
            //         setupObserver(element);
            //       } else {
            //         const resizeObserver = new ResizeObserver((entries) => {
            //           for (const entry of entries) {
            //             if (entry.contentRect.width > 0 && entry.contentRect.height > 0) {
            //               setupObserver(element);
            //               resizeObserver.disconnect();
            //               break;
            //             }
            //           }
            //         });
            //         resizeObserver.observe(element);
            //       }
            //     }
            //   } : null}
            // >
            //   <ExpertTeaserMobile
            //     expert={expert}
            //     isOnline={isOnline(expert)}
            //     inlineButton={direction !== 'row'}
            //     buttonText={expertButtonText}
            //   />
            // </div>
          )
        })}
      </div>

      {/* Индикаторы загрузки */}
      {/* {(isLoading || isFetchingNextPage) && (
        <>
          <div className="flex justify-center mt-6 hidden md:flex">
            <LoadingSpinner />
            <span className="ml-2 text-gray-500">
              {isLoading ? 'Загружаем экспертов...' : 'Загружаем еще...'}
            </span>
          </div>
          <div className="flex justify-center mt-6 md:hidden">
            <LoadingSpinner />
            <span className="ml-2 text-gray-500">
              {isLoading ? 'Загружаем экспертов...' : 'Загружаем еще...'}
            </span>
          </div>
        </>
      )} */}

      {/* {error && (
        <div className="text-center mt-6 text-red-500">
          Ошибка загрузки экспертов. Попробуйте обновить страницу.
        </div>
      )} */}

      {/* {!hasNextPage && filteredExpertsList.length > 0 && (
        <div className="text-center mt-6 text-gray-500">
          Все эксперты загружены ({filteredExpertsList.length} экспертов)
        </div>
      )} */}

      {/* {!isLoading && filteredExpertsList.length === 0 && (
        <div className="text-center mt-6 text-gray-500">
          Эксперты не найдены
        </div>
      )} */}
    </div>
  )
}

export default memo(ExpertsList)