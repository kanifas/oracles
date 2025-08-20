"use client"

import { useParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { Conference } from '@/widgets';
import { ClientService, ExpertService } from '@/shared/services';
import { IClient, IClientBook, IExpert } from '@/shared/types';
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

  const fetchClientBooks = async (): Promise<IClientBook[]> => {
    try {
      const { data, status, statusText } = await ClientService.getBooks();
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

  const {
    data: clientBooks,
  } = useQuery({
    queryKey: ['clientBooks'],
    queryFn: fetchClientBooks,
    enabled: isClient(),
    refetchInterval: 10000, /* рефетч данных каждые 10 секунд */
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

  let remoteUsername;

  if (client && clientBooks) {
    const book = clientBooks.find(book => book.id === Number(params.id));

    if (book) {
      remoteUsername = book.expertName
    }
  }

  if (expert) {
    const books = [];
    for (const record of expert.schedule) {
      if (record.books.length > 0) {
        books.push(...record.books)
      }
    }

    const book = books.find(b => b.id === Number(params.id));
    if (book) {
      remoteUsername = book.client.name ?  book.client.name : 'Без имени'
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