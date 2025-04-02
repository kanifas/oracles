'use client'

import {
  useEffect,
  useState,
  memo,
  useContext,
  useCallback,
} from 'react'
import { ExpertsMetaDataContext } from '@/shared/providers/MetaDataProvider'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import {
  // ISpeciality,
  ICategory,
  ITag,
  TExpertsMetaData,
  TExpertsFilterState,
  EExpertsFilterStateKeys,
} from '@/shared/types'
import clsx from 'clsx'


const ExpertsFilter = () => {
  const [isOpen, setIsOpen] = useState(false);
  const expertsMetaData = useContext<TExpertsMetaData>(ExpertsMetaDataContext);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<TExpertsFilterState>({
    [EExpertsFilterStateKeys.speciality]: null,
    [EExpertsFilterStateKeys.category]: null,
  });

  useEffect(() => {
    setSelected({
      [EExpertsFilterStateKeys.speciality]: searchParams.get(EExpertsFilterStateKeys.speciality),
      [EExpertsFilterStateKeys.category]: searchParams.get(EExpertsFilterStateKeys.category)
    })
  }, [searchParams])

  const createQueryString = useCallback((paramName: string, paramValue: string | null) => {
    // Здесь так, потому, что searchParams только для чтения
    const params = new URLSearchParams(searchParams)
    // Всегда удалить тег
    params.delete(EExpertsFilterStateKeys.tag)
    if (!paramValue) {
      params.delete(paramName)
    } else {
      // if (paramName === EExpertsFilterStateKeys.speciality) {
      //   const existedCategoryParam = params.get(EExpertsFilterStateKeys.category);
      //   params.delete(EExpertsFilterStateKeys.category);
      //   params.set(paramName, paramValue);
      //   params.set(EExpertsFilterStateKeys.category, existedCategoryParam!);
      // } else {
      //   params.set(paramName, paramValue)
      // }
      params.set(paramName, paramValue)
    }
    
    return params
  }, [searchParams])

  const onFilterItemClick = useCallback((
    typeName: EExpertsFilterStateKeys.speciality | EExpertsFilterStateKeys.category,
    typeId: string
  ) => {
    if (selected[typeName] === typeId) {
      setSelected(selectedState => {
        return {
          ...selectedState,
          [typeName]: null
        }
      })
      
      router.push(pathname + '?' + createQueryString(typeName, null))
    } else {
      setSelected(selectedState => {
        return {
          ...selectedState,
          [typeName]: typeId
        }
      })
      router.push(pathname + '?' + createQueryString(typeName, typeId))
    }
  }, [selected, pathname, router, createQueryString])


  let categories: Array<ICategory & {tags: ITag[]}> = []
  if (expertsMetaData && expertsMetaData.specialities) {
    if (selected[EExpertsFilterStateKeys.speciality]) {
      const selectedSpecId = selected[EExpertsFilterStateKeys.speciality]
      for (const item of expertsMetaData.specialities) {
        if (selectedSpecId === item.id) {
          categories = item.categories
        }
      }
    } else {
      expertsMetaData.specialities.forEach(metaDataSpeciality => {
        metaDataSpeciality.categories.forEach(metaDataCategory => {
          if (!categories.find(({ id }) => metaDataCategory.id === id)) {
            categories.push(metaDataCategory)
          }
        })
      })
    }
  }

  const isSomethingChecked = selected[EExpertsFilterStateKeys.speciality] || selected[EExpertsFilterStateKeys.category];

  return (
    <div>
      <div
        className="text-base text-gray-500 md:hidden flex items-center flex-nowrap gap-1 relative"
        style={{float: 'right', marginTop: -36}}
        onClick={() => setIsOpen(!isOpen)}
      >
        Фильтры
        {isOpen && (
          <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M13 7L7 1L1 7" stroke="#858493" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        )}
        {!isOpen && (
          <>
            <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13 1L7 7L1 1" stroke="#858493" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            {isSomethingChecked && (
              <div style={{position:'absolute',height:8,width:8,borderRadius:4,background:'#6D974C',right:13,top:-3}} />
            )}
          </>
        )}
      </div>

      <div className={clsx(
        isOpen ? 'block' : 'hidden',
        'md:block'
      )}>
        {/* Специальности */}
        {expertsMetaData?.specialities && (
          <>
            <h2  className="text-lg leading-none mb-[18px]">
              Специальности
            </h2>
            <div className="flex flex-wrap gap-x-2 gap-y-4 mb-8">
              {expertsMetaData.specialities.map(({ id, name }) => (
                <div
                  key={id}
                  className={`
                    pt-[6px] pb-[8px]
                    px-[14px]
                    cursor-pointer
                    text-nowrap
                    leading-none
                    rounded-2xl
                    text-[15px]
                    font-medium
                    ${selected[EExpertsFilterStateKeys.speciality] === id ? 'bg-brand-green text-white' : 'bg-filter-off text-black'}
                  `}
                  onClick={() => onFilterItemClick(EExpertsFilterStateKeys.speciality, id)}
                >
                  {name}
                </div>
              ))}
            </div>
          </>
        )}

        {/* Категории */}
        {categories && (
          <>
            <h2  className="text-lg leading-none mb-[18px]">
              Категории
            </h2>
            <div className="flex flex-wrap gap-x-2 gap-y-4">
              {categories.map(({ id, name }) => (
                <div
                  key={id}
                  className={`
                    pt-[6px] pb-[8px]
                    px-[14px]
                    cursor-pointer
                    text-nowrap
                    leading-none
                    rounded-2xl
                    text-[15px]
                    font-medium
                    ${selected[EExpertsFilterStateKeys.category] === id ? 'bg-brand-green text-white' : 'bg-filter-off text-black'}
                  `}
                  onClick={() => onFilterItemClick(EExpertsFilterStateKeys.category, id)}
                >
                  {name}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default memo(ExpertsFilter)
