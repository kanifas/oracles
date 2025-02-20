'use client'
import { ExpertsList } from '@/widgets'
import { ExpertsFilter } from "@/shared/ui"
import { useCallback, useContext, useEffect, useState } from 'react'
// import { DataService } from '@/shared/services'
// import { useQuery } from '@tanstack/react-query'
import { ExpertsMetaDataContext } from '@/shared/providers/MetaDataProvider'
import {
  EFilterDivsType,
  TFilterData,
  TFilterState,
} from '@/shared/types'

// const fetchMeta = async () => {
//   try {
//     const { data, status, statusText } = await DataService.fetchMeta()
//     if (status === 200) {
//       return data
//     }
//     throw new Error(`${status}: ${statusText}`)
//   } catch (error) {
//     return Promise.reject(error)
//   }
// }

export default function PageContent() {
  const [isFilterVisible, setIsFilterVisible] = useState(false)
  const [initFilterData, setInitFilterData] = useState<TFilterData>([])
  const [filterState, setFilterState] = useState<TFilterState>({
    [EFilterDivsType.specialities]: [],
    [EFilterDivsType.categories]: [],
  })
  // const { data: meta } = useQuery({ queryKey: ['meta'], queryFn: fetchMeta })

  const expertsMetaData = useContext(ExpertsMetaDataContext)
  
  useEffect(() => {
    if (expertsMetaData && !expertsMetaData.error) {
      console.log(expertsMetaData);
      
      const specialities = expertsMetaData.specialities.map(({id, name}) => ({id, name}))
      const categories = expertsMetaData.specialities[0].categories.map(({id, name}) => ({id, name}))
      setInitFilterData([
        {title: 'Специальности', values: specialities, type: EFilterDivsType.specialities},
        {title: 'Категории', values: categories, type: EFilterDivsType.categories},
      ])
    }
  }, [expertsMetaData])

  const onFilterChange = useCallback((newFilterState: TFilterState) => {
    setFilterState(newFilterState)
  }, [])

  return (
    <div className="
      grid
      gap-4
      grid-cols-1
      md:grid-cols-[1fr_328px]
    ">
      <div>
        <div className="
          flex
          justify-between
          mb-[18px]
        ">
          <h1 className="
            text-[28px]
            font-serif
            leading-none
          ">
            Каталог экспертов
          </h1>
          <span
            className="text-base text-gray-500 md:hidden"
            onClick={() => setIsFilterVisible(!isFilterVisible)}
          >
            Фильтры
          </span>
        </div>

        <div className="md:hidden">
          {isFilterVisible && (
            <ExpertsFilter
              data={initFilterData}
              onChange={onFilterChange}
            />
          )}
        </div>

        <ExpertsList
          className="mt-4"
          compact
          filterState={filterState}
        />
      </div>

      <div className="hidden md:block pt-2">
        <ExpertsFilter
          data={initFilterData}
          onChange={onFilterChange}
        />
      </div>
    </div>
  );
}
