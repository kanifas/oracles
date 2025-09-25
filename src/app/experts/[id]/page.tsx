'use client'

import { useCallback, useState } from 'react';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import {
  ExpertHero,
  ExpertCardSchedule,
  // Feedbacks,
  ExpertCardScheduleMobileModal,
} from '@/widgets';
import {
  Hello,
  ConsultDetails,
  Button,
  // Breadcrumbs,
} from '@/shared/ui';
import { ExpertService, ClientService } from '@/shared/services';
import { isClient, isOnline } from '@/shared/utils';

const ExpertPage = () => {
  const params = useParams<{id: string}>();
  const [isMobileBookingModalOpen, setIsMobileBookingModalOpen] = useState(false);

  const fetchClient = async () => {
    try {
      const { data, status, statusText } = await ClientService.getClient();
      if (status === 200) {
        return data
      }
      throw new Error(`${status}: ${statusText}`)
    } catch (error) {
      return Promise.reject(error)
    }
  };

  const {
    data: client,
    // isLoading: isclientLoading,
    // isError: isclientError,
    // isSuccess: isclientSuccess
  } = useQuery({
    queryKey: ['client'],
    queryFn: fetchClient,
    enabled: isClient(),
    refetchInterval: 10000, /* рефетч данных каждые 10 секунд */
  });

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
  }, [])

  const {
    data: expertsList = [],
    refetch,
  } = useQuery({
    queryKey: ['expertsList'],
    queryFn: fetchExpertsList,
    refetchInterval: 10000,
  })

  const fetchCover = useCallback(async () => {
    try {
      const { data, status, statusText } = await ExpertService.getCover(params.id)
      if (status === 200) {
        const url = URL.createObjectURL(data)
        return url;
      }
      throw new Error(`${status}: ${statusText}`)
    } catch (err) {
      return Promise.reject(err)
    }
  }, [params])

  const { data: cover } = useQuery({
    queryKey: ['expertCover', params.id],
    queryFn: fetchCover,
    enabled: Boolean(params.id)
  })

  const expert = expertsList.find(({ id }) => id.toString() === params.id)

  if (!expert) {
    return null
  }

  return (
    <>
      {/* <Breadcrumbs /> */}

      <div className="
        mb-10
        grid
        gap-4
        grid-cols-1
        md:grid-cols-[1fr_328px]
      ">
        <div>
          <ExpertHero
            rate={expert.rate}
            cover={cover}
            name={expert.name}
            isOnline={isOnline(expert)}
            speciality={expert.speciality.name}
          />

          <h2 className="
            mt-[18px]
            md:mt-8
            mb-[18px]
            md:mb-8
            text-lg
            leading-5
            font-serif
          ">
            &ldquo;{expert.slogan}&rdquo;
          </h2>

          <Hello expertId={expert.id} title="Слушать приветствие эксперта" />

          <h2 className="
            mt-[18px]
            md:mt-8
            text-lg
            leading-none
            font-serif
            mb-3
          ">
            О себе
          </h2>
          {expert.description.split('.').map((text, index) => (
            <p key={index} className="text-base mb-3 leading-[19px]">
              {text}
            </p>
          ))}

          <h2 className="
            mt-8
            text-lg
            leading-none
            font-serif
            font-medium
            mb-3
          ">
            Работаю со сферами жизни
          </h2>
          <div className="flex flex-wrap gap-4">
            {expert.categories.map(({ id, name }) => (
              <Button
                key={id}
                compact
                inline
                href={`/experts?category=${id}`}
                style={{ background: '#F0E7E1', color: '#000' }}
              >
                {name}
              </Button>
            ))}
          </div>

          {/* <Feedbacks /> */}

          <div className="md:hidden mt-8">
            <ConsultDetails />
          </div>
        </div>

        <aside className="hidden md:block">
          <ExpertCardSchedule
            style={{marginBottom: 70}}
            rate={expert.rate}
            data={expert.schedule}
            expertId={expert.id}
            refetch={refetch}
            clientBalance={client?.balance}
          />

          <ConsultDetails />
        </aside>
      </div>

      {!isMobileBookingModalOpen && (
        <div
          className="md:hidden p-4 fixed bottom-0 left-0 right-0 z-50"
          style={{
            background: 'linear-gradient(0deg,rgba(255, 255, 255, 1) 70%, rgba(255, 255, 255, 0) 100%)'
          }}
        >
          <Button
            className="px-6 font-bold"
            onClick={() => {
              setIsMobileBookingModalOpen(true);
              // Яндекс метрика
              if (typeof window.ym !== undefined) {
                window.ym(100045421,'reachGoal','consult');
                window.ym(100045421,'reachGoal','getconsult');
              }
            }}
          >
            Получить консультацию
          </Button>
        </div>
      )}
      {isMobileBookingModalOpen && (
        <div className="md:hidden">
          <ExpertCardScheduleMobileModal
            data={expert.schedule}
            rate={expert.rate}
            expertId={expert.id}
            expertName={expert.name}
            onClose={() => setIsMobileBookingModalOpen(false)}
            refetch={refetch}
          />
        </div>
      )}
    </>
  )
}

export default ExpertPage
