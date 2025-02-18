'use client'
import { FC, useEffect, useState, memo, useCallback } from 'react';
// import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import {
  ISpecialty,
  ICategory,
  EFilterDivsType,
  TFilterData
} from '@/shared/types'

interface IProps {
  data: TFilterData
  onChange?: (selected: {
    [EFilterDivsType.specialities]: ISpecialty[],
    [EFilterDivsType.categories]: ICategory[],
  }) => void
}

const ExpertsFilter:FC<IProps> = ({
  data = [],
  onChange = () => {},
}) => {
  //const router = useRouter()
  //const pathname = usePathname()
  //const searchParams = useSearchParams()

  const [selected, setSelected] = useState<{
    [EFilterDivsType.specialities]: ISpecialty[],
    [EFilterDivsType.categories]: ICategory[],
  }>({
    [EFilterDivsType.specialities]: [],
    [EFilterDivsType.categories]: []
  })

  // const createQueryString = useCallback((name: string, value: string) => {
  //   const params = new URLSearchParams(searchParams?.toString())
  //   params.set(name, value)
  //   return params.toString()
  // }, [searchParams])

  // useEffect(() => {
  //   if (!searchParams || tags.length === 0) {
  //     return
  //   }
  //   const urlStringTags = searchParams.get('tags')?.split('.')

  //   if (!urlStringTags || !urlStringTags[0]) {
  //     return
  //   }

  //   const urlObjectTags: ITag[] = []
  //   urlStringTags.forEach(tagString => {
  //     const foundTag = tags.find(item => item.tag === tagString)
  //     if (foundTag) {
  //       return urlObjectTags.push(foundTag)
  //     }
  //   })

  //   if (urlObjectTags.length > 0) {
  //     setSelected(urlObjectTags)
  //   }
  // }, [searchParams, tags])


  // const onClickSpeciality = (speciality: ISpecialty) => {
  //   let newSelected:ISpecialty[] = []
  //   if (selectedSpecialities.some(item => item.id === speciality.id)) {
  //     newSelected = selectedSpecialities.filter(item => item.id !== speciality.id)
  //   } else {
  //     newSelected = [...selectedSpecialities, speciality]
  //   }
  //   const tagsSearchParam = newSelected.map(item => item.id).join('.')
  //   router.push(pathname + '?' + createQueryString('specialities', tagsSearchParam))

  //   setSelectedSpecialities(newSelected)
  // }

  const onChipClick = useCallback((
    type: EFilterDivsType.specialities | EFilterDivsType.categories,
    item: ISpecialty | ICategory
  ) => {
    const isSelected = selected[type].find(i => i.id === item.id)
    if (!isSelected) {
      setSelected(selectedState => {
        return {
          ...selectedState,
          [type]: [...selectedState[type], item]
        }
      })
    } else {
      setSelected(selectedState => {
        return {
          ...selectedState,
          [type]: selectedState[type].filter(i => i.id !== item.id)
        }
      })
    }
  }, [selected])

  useEffect(() => {
    onChange(selected)
  }, [onChange, selected])

  return (
    <>
      {data && (
        data.map(({ title, values, type }) => (
          <div key={type}>
            <h2  className="text-lg leading-none mb-[18px]">
              {title}
            </h2>

            <div className="flex flex-wrap gap-x-2 gap-y-4 mb-8">
            {values.map(({ id, name }) => {

              const isSelected = selected[type].some(i => i.id === id)

              return <div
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
                  ${isSelected ? 'bg-brand-green text-white' : 'bg-filter-off text-black'}
                `}
                onClick={() => onChipClick(type, {id, name})}
              >
                {name}
              </div>
            })}
            </div>
          </div>
        ))
      )}
    </>
  )
}

export default memo(ExpertsFilter)
