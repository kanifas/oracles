'use client'

import {
  FC,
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

interface IProps {
  onChange?: (selected: TExpertsFilterState) => void
}

const ExpertsFilter:FC<IProps> = ({
  onChange = () => {},
}) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [selected, setSelected] = useState<TExpertsFilterState>({
    [EExpertsFilterStateKeys.speciality]: null,
    [EExpertsFilterStateKeys.category]: null,
    [EExpertsFilterStateKeys.tag]: null,
  })

  useEffect(() => {
    const initialSelected: TExpertsFilterState = {
      [EExpertsFilterStateKeys.speciality]: null,
      [EExpertsFilterStateKeys.category]: null,
      [EExpertsFilterStateKeys.tag]: null,
    }

    const params = new URLSearchParams(document.location.search)
    const specialityId = params.get(EExpertsFilterStateKeys.speciality)
    const categoryId = params.get(EExpertsFilterStateKeys.category)
    const tagId = params.get(EExpertsFilterStateKeys.tag)

    if (specialityId) {
      initialSelected[EExpertsFilterStateKeys.speciality] = specialityId
    }
    if (categoryId) {
      initialSelected[EExpertsFilterStateKeys.category] = categoryId
    }
    if (tagId) {
      initialSelected[EExpertsFilterStateKeys.tag] = tagId
    }
    setSelected(initialSelected)
  }, [])

  const expertsMetaData = useContext<TExpertsMetaData>(ExpertsMetaDataContext)

  const createQueryString = useCallback((paramName: string, paramValue: string | null) => {
    const params = new URLSearchParams(searchParams)
    if (paramValue === null) {
      params.delete(paramName)
    } else {
      params.set(paramName, paramValue)
    }
    if (paramName === EExpertsFilterStateKeys.category) {
      params.delete(EExpertsFilterStateKeys.tag)
    }
    return params
  }, [searchParams])

  useEffect(() => {
    onChange(selected)
  }, [onChange, selected])

  const onFilterItemClick = useCallback((
    typeName: EExpertsFilterStateKeys.speciality | EExpertsFilterStateKeys.category | EExpertsFilterStateKeys.tag,
    typeId: string
  ) => {
    if (selected[typeName] === typeId) {
      setSelected(selectedState => {
        const newSelectedState = {
          ...selectedState,
          [typeName]: null
        }
        return newSelectedState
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

    // Всегда обнуляем теги
    if (typeName === EExpertsFilterStateKeys.speciality || typeName === EExpertsFilterStateKeys.category) {
      setSelected(selectedState => {
        return {
          ...selectedState,
          [EExpertsFilterStateKeys.tag]: null
        }
      })
    }
  }, [selected, pathname, router, createQueryString])

  // if (expertsMetaData?.error) {
  //   return <div className="border border-solid border-red-400 p-4">
  //     Ошибка загрузки данных
  //   </div>
  // }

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

  let tags: ITag[] = []
  if (selected[EExpertsFilterStateKeys.speciality] && selected[EExpertsFilterStateKeys.category]) {
    const selectedCategoryId = selected[EExpertsFilterStateKeys.category]
    const foundCategory = categories.find(({ id }) => selectedCategoryId === id)
    if (foundCategory) {
      tags = foundCategory?.tags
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

      {/* Теги. Если выбрана и специальность и категория */}
      {tags.length > 0 && (
        <div className="hidden md:block">
          <h2  className="text-lg leading-none mb-[18px]">
            Теги
          </h2>
          <div className="flex flex-wrap gap-x-2 gap-y-4 mb-8">
            {tags.map(({ id, name }) => (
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
                  ${selected[EExpertsFilterStateKeys.tag] === id ? 'bg-brand-green text-white' : 'bg-filter-off text-black'}
                `}
                onClick={() => onFilterItemClick(EExpertsFilterStateKeys.tag, id)}
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

export default memo(ExpertsFilter)
