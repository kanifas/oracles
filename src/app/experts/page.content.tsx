'use client'

import { ExpertsList, ExpertsFilter } from '@/widgets'
import { useEffect, /*useContext, useEffect,*/ useState } from 'react'
import { useSearchParams } from 'next/navigation'
import {
  EExpertsFilterStateKeys,
  TExpertsFilterState,
} from '@/shared/types'
import clsx from 'clsx'

const PageContent = () => {
  const [filterState, setFilterState] = useState<TExpertsFilterState>();
  const searchParams = useSearchParams();

  useEffect(() => {
    setFilterState({
      [EExpertsFilterStateKeys.speciality]: searchParams.get(EExpertsFilterStateKeys.speciality),
      [EExpertsFilterStateKeys.category]: searchParams.get(EExpertsFilterStateKeys.category)
    });
  }, [searchParams]);

  return (
    <div className="
      grid
      gap-4
      md:gap-5
      grid-cols-1
      md:grid-cols-[1fr_328px]
    ">
      <ExpertsList
        compact
        filterState={filterState}
      />

      <div className="-order-1 md:order-2">
        <ExpertsFilter />
      </div>
    </div>
  );
}

export default PageContent
