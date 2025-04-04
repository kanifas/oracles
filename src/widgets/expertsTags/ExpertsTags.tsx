'use client'

import {
  useEffect,
  useState,
  memo,
  useContext,
  useCallback,
  FC,
  HTMLAttributes,
} from 'react';
import { ExpertsMetaDataContext } from '@/shared/providers/MetaDataProvider';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import {
  ITag,
  TExpertsMetaData,
  EExpertsFilterStateKeys,
} from '@/shared/types';

interface IProps extends HTMLAttributes<HTMLDivElement> {
  className: string
}

const ExpertsFilter:FC<IProps> = ({
  className = ''
}) => {
  const expertsMetaData = useContext<TExpertsMetaData>(ExpertsMetaDataContext);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<string | null>(null);

  const createQueryString = useCallback((tagId: string | null) => {
    const params = new URLSearchParams(searchParams)
    if (!tagId) {
      params.delete(EExpertsFilterStateKeys.tag);
    } else {
      params.set(EExpertsFilterStateKeys.tag, tagId);
    }
    return params
  }, [searchParams]);

  useEffect(() => {
    if (
      !searchParams.get(EExpertsFilterStateKeys.speciality) ||
      !searchParams.get(EExpertsFilterStateKeys.category)) {
        if (searchParams.get(EExpertsFilterStateKeys.tag)) {
          setSelected(null);
          router.push(pathname + '?' + createQueryString(null));
        }
    }
    setSelected(searchParams.get(EExpertsFilterStateKeys.tag) || null);
  }, [searchParams, pathname, createQueryString, router]);


  const onTagClick = useCallback((tagId: string) => {
    if (searchParams.has(EExpertsFilterStateKeys.tag) && searchParams.get(EExpertsFilterStateKeys.tag) === tagId) {
      return
    }
    setSelected(tagId);
    router.push(pathname + '?' + createQueryString(tagId));
  }, [pathname, router, createQueryString, searchParams]);

  let tags: ITag[] = []
  expertsMetaData?.specialities?.forEach(speciality => {
    if (speciality.id === searchParams.get(EExpertsFilterStateKeys.speciality)) {
      speciality.categories.forEach(category => {
        if (category.id === searchParams.get(EExpertsFilterStateKeys.category)) {
          tags = category.tags;
        }
      })
    }
  });

  return (
    <div className={className}>
      {/* Теги. Если выбрана и специальность и категория */}
      {tags.length > 0 && (
        <div>
          <h2  className="text-lg font-semibold leading-none mb-[18px]">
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
                  ${selected === id ? 'bg-brand-green text-white' : 'bg-[#E1EBD9] text-black'}
                `}
                onClick={() => onTagClick(id)}
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default memo(ExpertsFilter)
