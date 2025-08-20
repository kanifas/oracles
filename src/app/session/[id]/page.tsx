"use client"

import { useParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { Conference } from '@/widgets';
import { ClientService, ExpertService } from '@/shared/services';
import { IClient, IExpert } from '@/shared/types';
import { Icon } from '@/shared/ui';
import { getRole, isClient, isExpert, removeRole } from '@/shared/utils';

const Page = () => {
  const params = useParams<{id: string}>();
  const router = useRouter();

  const fetchClient = async (): Promise<IClient> => {
  try {
    const { data, status, statusText } = await ClientService.getClient();
    if (status === 200) {
      return data
    }
    throw new Error(`${status}: ${statusText}`)
  } catch (error) {
    const e = error as AxiosError;
    if (e.status === 401 || e.status === 403) {
      removeRole();
      router.push('/login');
    }
    return Promise.reject(error);
  }
};

const fetchExpert = async (): Promise<IExpert> => {
  try {
    const { data, status, statusText } = await ExpertService.getExpert();
    if (status === 200) {
      return data
    }
    throw new Error(`${status}: ${statusText}`)
  } catch (error) {
    const e = error as AxiosError;
    if (e.status === 401 || e.status === 403) {
      removeRole();
      router.push('/login');
    }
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


  const {data: client } = useQuery({
    queryKey: ['clientData'],
    queryFn: fetchClient,
    enabled: isClient()
  });

  const {data: expert } = useQuery({
    queryKey: ['expertData'],
    queryFn: fetchExpert,
    enabled: isExpert()
  });

  useEffect(() => {
    if (!isClient() && !isExpert()) {
      router.back()
    }
  }, [router]);


  if (!params.id) {
    return null
  }

  if (client) {
    if (!client.sessions) {
      client.sessions = []
    }

    if (client.id == 1695 && !client.sessions.find(s => s.id === 845774)) {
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

    if (client.id == 1704 && !client.sessions.find(s => s.id === 3675627)) {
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

    if (client.id == 1905  && !client.sessions.find(s => s.id === 4444444)) {
      client.sessions.push({
        id: 4444444,
        start: 'some',
        end: 'some',
        status: 'BOOKED',
        duration: 123,
        details: {
          expertId: 2097,
          expertName: 'Эксперт 2097',
          expertSpeciality: 'some',
          expertRating: 5,
          expertMessage: 'some'
        }
      });
    }

    if (client.id == 1388  && !client.sessions.find(s => s.id === 7346723)) {
      client.sessions.push({
        id: 7346723,
        start: 'some',
        end: 'some',
        status: 'BOOKED',
        duration: 123,
        details: {
          expertId: 1926,
          expertName: 'Мой Эксперт 1926',
          expertSpeciality: 'some',
          expertRating: 5,
          expertMessage: 'some'
        }
      });
    }
  }

  if (expert) {
    if (!expert.schedule) {
      expert.schedule = []
    }

    if (expert.id == 1743 && !expert.schedule.find(s => s.id === 845774)) {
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

    if (expert.id == 1708 && !expert.schedule.find(s => s.id === 3675627)) {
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

    if (expert.id == 2097 && !expert.schedule.find(s => s.id === 4444444)) {
      expert.schedule.push({
        id: 4444444,
        start: 'some',
        end: 'some',
        status: 'BOOKED',
        details: {
          clientId: 1905,
          clientName: 'Клиент 1905',
          clientBirthday: 'some',
          clientMessage: 'some',
          sessionType: 'VIDEO'
        }
      });
    }

    if (expert.id == 1926 && !expert.schedule.find(s => s.id === 7346723)) {
      expert.schedule.push({
        id: 7346723,
        start: 'some',
        end: 'some',
        status: 'BOOKED',
        details: {
          clientId: 1388,
          clientName: 'Мой клиент 1388',
          clientBirthday: 'some',
          clientMessage: 'some',
          sessionType: 'VIDEO'
        }
      });
    }
  }

  let remoteUsername;

  if (client) {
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

  // Пока данные не получены
  if ((isClient() && !client) || (isExpert() && !expert)) {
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
      role={getRole()}
      client={client}
      expert={expert}
      remoteUsername={remoteUsername}
    />
  );
};

export default Page