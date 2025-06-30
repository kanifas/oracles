"use client"

import { useParams } from 'next/navigation';
import { useCookies } from 'react-cookie';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query'
import { Conference } from '@/widgets';
import { ROLE } from '@/shared/constants';
import { ClientService, ExpertService } from '@/shared/services';
import { IClient, IExpert } from '@/shared/types';
import { Icon } from '@/shared/ui';
import { useEffect } from 'react';

const fetchClient = async (): Promise<IClient> => {
  try {
    const { data, status, statusText } = await ClientService.getClient()
    if (status === 200) {
      return data
    }
    throw new Error(`${status}: ${statusText}`)
  } catch (error) {
    return Promise.reject(error);
  }
};

const fetchExpert = async (): Promise<IExpert> => {
  try {
    const { data, status, statusText } = await ExpertService.getExpert()
    if (status === 200) {
      return data
    }
    throw new Error(`${status}: ${statusText}`)
  } catch (error) {
    return Promise.reject(error);
  }
};

// const fetchCover = useCallback(async () => {
  //   try {
  //     const { data, status, statusText } = await ExpertService.getCover(params.id)
  //     if (status === 200) {
  //       const url = URL.createObjectURL(data)
  //       return url;
  //     }
  //     throw new Error(`${status}: ${statusText}`)
  //   } catch (err) {
  //     return Promise.reject(err)
  //   }
  // }, [params])

  // const { data: cover = null} = useQuery({
  //   queryKey: ['expertCover', params.id],
  //   queryFn: fetchCover,
  // })

const Page = () => {
  const params = useParams<{id: string}>();
  const [cookies] = useCookies(['role']);
  const router = useRouter();

  const isClient = cookies.role === ROLE.CLIENT;
  const isExpert = cookies.role === ROLE.EXPERT;

  const {data: client } = useQuery({
    queryKey: ['clientData'],
    queryFn: fetchClient,
    enabled: isClient
  });

  const {data: expert } = useQuery({
    queryKey: ['expertData'],
    queryFn: fetchExpert,
    enabled: isExpert
  });

  useEffect(() => {
    if (!isClient && !isExpert) {
      router.back()
    }
  }, [isClient, isExpert, router]);


  if (!params.id) {
    return null
  }

  // Пока данные не получены
  if ((isClient && !client) || (isExpert && !expert)) {
    return (
      <div className="md:pb-[176px]">
        <h1 className="text-[15px] leading-none font-sans mb-2 text-[#858493]">
          Подготовка к звонку
        </h1>
        <h2 className="text-[28px] leading-none font-serif mb-5">
          Проверка камеры и микрофона
        </h2>
        <div className="w-full aspect-video bg-[#b8b4b1] rounded-[10px] flex justify-center items-center">
          <Icon type="spiner" />
        </div>
      </div>
    )
  }

  if (client) {
      if (!client.sessions) {
        client.sessions = []
      }
      if (client.sessions.length === 0) {
        if (client.id == 1695) {
          client.sessions.push({
            id: 845774,
            start: 'some',
            end: 'some',
            status: 'BOOKED',
            duration: 123,
            details: {
              expertId: 1743,
              expertName: 'Эксперт 1743',
              expertSpeciality: 'some',
              expertRating: 5,
              expertMessage: 'some'
            }
          });
        }

        if (client.id == 1704) {
          client.sessions.push({
            id: 3675627,
            start: 'some',
            end: 'some',
            status: 'BOOKED',
            duration: 123,
            details: {
              expertId: 1708,
              expertName: 'Эксперт 1708',
              expertSpeciality: 'some',
              expertRating: 5,
              expertMessage: 'some'
            }
          });
        }

        if (client.id == 1388) {
          client.sessions.push({
            id: 7346723,
            start: 'some',
            end: 'some',
            status: 'BOOKED',
            duration: 123,
            details: {
              expertId: 1657,
              expertName: 'Мой Эксперт 1657',
              expertSpeciality: 'some',
              expertRating: 5,
              expertMessage: 'some'
            }
          });
        }
      }
      }

    if (expert) {
      if (!expert.schedule) {
        expert.schedule = []
      }
      if (expert.schedule.length === 0) {
        if (expert.id == 1743) {
          expert.schedule.push({
            id: 845774,
            start: 'some',
            end: 'some',
            status: 'BOOKED',
            details: {
              clientId: 1695,
              clientName: 'Клиент 1695',
              clientBirthday: 'some',
              clientMessage: 'some',
              sessionType: 'VIDEO'
            }
          });
        }

        if (expert.id == 1708) {
          expert.schedule.push({
            id: 3675627,
            start: 'some',
            end: 'some',
            status: 'BOOKED',
            details: {
              clientId: 1704,
              clientName: 'Эксперт 1704',
              clientBirthday: 'some',
              clientMessage: 'some',
              sessionType: 'VIDEO'
            }
          });
        }

        if (expert.id == 1388) {
          expert.schedule.push({
            id: 7346723,
            start: 'some',
            end: 'some',
            status: 'BOOKED',
            details: {
              clientId: 1657,
              clientName: 'Мой клиент 1657',
              clientBirthday: 'some',
              clientMessage: 'some',
              sessionType: 'VIDEO'
            }
          });
        }
      }
  }

  let remoteUsername;

  if (client) {
    console.log('+++++', client.sessions);
    const session = client.sessions.find(s => s.id === Number(params.id));

    if (session) {
      remoteUsername = session.details.expertName
    }
  }

  if (expert) {
    const session = expert.schedule.find(s => s.id === Number(params.id));
    if (session) {
      remoteUsername = session.details?.clientName ?  session.details.clientName : 'Без имени'
    }
  }

  if (!remoteUsername) {
    return (
      <div>
        Некорректный идентификатор сессии
      </div>
    )
  }

  return (
    <Conference
      id={params.id}
      role={cookies.role}
      client={client}
      expert={expert}
      remoteUsername={remoteUsername}
    />
  );
};

export default Page