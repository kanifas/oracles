'use client'

import { ExpertsList } from '@/widgets'
import { ExpertsFilter } from "@/shared/ui"
import { useCallback, /*useContext, useEffect,*/ useState } from 'react'
import {
  // EExpertsFilterStateKeys,
  TExpertsFilterState,
} from '@/shared/types'

export default function PageContent() {
  const [isFilterVisible, setIsFilterVisible] = useState(false)
  const [filterState, setFilterState] = useState<TExpertsFilterState>()

  const onFilterChange = useCallback((newFilterState: TExpertsFilterState) => {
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
          onChange={onFilterChange}
        />
      </div>
    </div>
  );
}
