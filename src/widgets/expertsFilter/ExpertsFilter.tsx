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


const ExpertsFilter = () => {
  const expertsMetaData = useContext<TExpertsMetaData>(ExpertsMetaDataContext)
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [selected, setSelected] = useState<TExpertsFilterState>({
    [EExpertsFilterStateKeys.speciality]: null,
    [EExpertsFilterStateKeys.category]: null,
  })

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

  return (
    <>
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
          <div className="flex flex-wrap gap-x-2 gap-y-4 mb-8">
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
    </>
  )
}

export default memo(ExpertsFilter)
