'use client'
import Image from 'next/image';
import { useCallback } from 'react'
import { useParams } from 'next/navigation'
import { useQuery } from '@tanstack/react-query';
import { ExpertHero, ExpertCardSchedule, Feedbacks } from '@/widgets';
import {
  Hello,
  ConsultDetails,
  GetConsultMobile,
  Button,
  // Breadcrumbs,
} from '@/shared/ui';
import rune2 from '@/shared/assets/images/rune-rune.svg';
import { ExpertService } from '@/shared/services';
// import Test from './Test';

const ExpertPage = () => {
  const params = useParams<{id: string}>()

  const fetchExpertsList = useCallback(async () => {
    try {
      const { data, status, statusText } = await ExpertService.getExperts()
      if (status === 200) {
        return data
      }
      throw new Error(`${status}: ${statusText}`)
    } catch (error) {
      return Promise.reject(error)
    }
  }, [])

  const { data: expertsList = []} = useQuery({
    queryKey: ['expertsList'],
    queryFn: fetchExpertsList,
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

  const { data: cover = null} = useQuery({
    queryKey: ['expertCover', params.id],
    queryFn: fetchCover,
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
            cover={cover}
            name={expert.name}
            isOnline={false}
            rating={5}
            speciality={expert.speciality}
          />
          {/* <Test /> */}

          <div className="flex md:hidden mt-8 gap-5 text-[#858493]">
            <div>
              <div className="w-12 h-12 bg-[#f2e8e0] rounded-[50px] flex justify-center items-center">
                <Image src={rune2} alt="" />
              </div>
              рунолог
            </div>
          </div>

          <h2 className="
            mt-8
            text-lg
            leading-5
            font-serif
          ">
            “{expert.slogan}”
          </h2>

          <Hello/>

          <h2 className="
            mt-8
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

          <Feedbacks />

          <div className="md:hidden mt-8">
            <ConsultDetails />
            <GetConsultMobile />
          </div>
        </div>

        <aside className="hidden md:block">
          <ExpertCardSchedule expertId={expert.id} style={{marginBottom: 70}} data={[
            {id:'1', start: '2025-03-15T11:00', end: '2025-03-15T12:00', busy: false, approved: false},
            {id:'2', start: '2025-03-15T12:00', end: '2025-03-15T13:00', busy: true, approved: true},
            {id:'3', start: '2025-03-15T14:00', end: '2025-03-15T15:00', busy: true, approved: false},
            {id:'4', start: '2025-03-15T21:00', end: '2025-03-15T22:00', busy: false, approved: false},
            {id:'5', start: '2025-03-15T22:00', end: '2025-03-15T23:00', busy: false, approved: false},

            {id:'6', start: '2025-03-16T10:00', end: '2025-03-16T11:00', busy: true, approved: true},
            {id:'7', start: '2025-03-16T11:00', end: '2025-03-16T12:00', busy: true, approved: true},
            {id:'8', start: '2025-03-16T12:00', end: '2025-03-16T13:00', busy: false, approved: false},
            {id:'9', start: '2025-03-16T13:00', end: '2025-03-16T14:00', busy: false, approved: false},
            {id:'10', start: '2025-03-16T16:00', end: '2025-03-16T17:00', busy: false, approved: false},
            {id:'11', start: '2025-03-16T17:00', end: '2025-03-16T18:00', busy: false, approved: false},
            {id:'12', start: '2025-03-16T21:00', end: '2025-03-16T22:00', busy: true, approved: true},
            {id:'13', start: '2025-03-16T22:00', end: '2025-03-16T23:00', busy: true, approved: true},
          ]} />
          
          <ConsultDetails />
        </aside>
      </div>
    </>
  )
}

export default ExpertPage
