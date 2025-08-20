'use client'

import { AxiosError } from 'axios'
import { useState, useEffect, useReducer, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import toast, { Toaster } from 'react-hot-toast'

// import Skeleton from '@/widgets/client/personal/ClientPersonalSkeleton'
import { /*useQueries, useIsFetching, */ useQuery } from '@tanstack/react-query'
import {
  UserAside,
  ClientPersonal,
  ClientContacts,
  ClientNotifies,
  ClientFutureSessions,
  ClientLastSessions,
  ClientBalance,
  ClientExperts,
  ExpertPersonal,
  ExpertContacts,
  ExpertNotifies,
  ExpertCommingRequiests,
  ExpertFutureSessions,
  ExpertBalance,
  ExpertPaymentHistory,
  ExpertProfileSchedule,
} from '@/widgets'
import { Button } from '@/shared/ui'
import {
  formateBirthday,
  unformateBirthday,
  createPromiseManipulator,
  isClient,
  isExpert,
  hasRole,
  removeRole,
} from '@/shared/utils'
import { AuthService, ClientService, ExpertService } from '@/shared/services'
import { USER_NAV_LINKS } from '@/shared/constants'
import {
  TClientProfileAction,
  TClientProfileState,
  TExpertProfileAction,
  TExpertProfileState,
  IClient,
  IExpert,
} from '@/shared/types'

const initClientProfileState = {
  name: '',
  email: '',
  sex: '',
  birthday: '',
  notificationMethods: [],
  commentAnonymously: false
}
function clientProfileReducer(state: TClientProfileState, action: TClientProfileAction) {
  const {key, value} = action
  switch (key) {
    case 'name': return {...state, name: value}
    case 'email': return { ...state, email: value }
    case 'sex': return { ...state, sex: value }
    case 'birthday': return { ...state, birthday: unformateBirthday(value) }
    case 'notificationMethods': return { ...state, notificationMethods: value }
    case 'commentAnonymously': return { ...state, commentAnonymously: value }
    default: return state
  }
}

const initExpertProfileState = {
  notificationMethods: []
}
function expertProfileReducer(state: TExpertProfileState, action: TExpertProfileAction) {
  const {key, value} = action
  switch (key) {
    case 'notificationMethods': return { ...state, notificationMethods: value }
    default: return state
  }
}

const Page = () => {
  const router = useRouter();
  const [navKey, setNavKey] = useState(USER_NAV_LINKS.PROFILE);
  const [clientProfileState, clientProfileDispatch] = useReducer(clientProfileReducer, initClientProfileState);
  const [expertProfileState, expertProfileDispatch] = useReducer(expertProfileReducer, initExpertProfileState);
  const [isSaveProcess, setIsSaveProcess] = useState(false);
  // const [scheduleDate, setScheduleDate] = useState<Date | null>(new Date())

  useEffect(() => {
    if (!hasRole()) {
      router.push('/login')
    }
  }, [router]);

  const fetchClient = useCallback(async () => {
    try {
      const { data, status, statusText } = await ClientService.getClient();
      if (status === 200) {
        return data
      }
      throw new Error(`${status}: ${statusText}`)
    } catch (error) {
      const e = error as AxiosError
      if (e.status === 401 || e.status === 403) {
        removeRole();
        router.push('/login')
      }
      return Promise.reject(e)
    }
  }, [router]);

  const fetchClientBooks = useCallback(async () => {
    try {
      const { data, status, statusText } = await ClientService.getBooks();
      if (status === 200) {
        return data
      }
      throw new Error(`${status}: ${statusText}`)
    } catch (error) {
      const e = error as AxiosError
      if (e.status === 401 || e.status === 403) {
        removeRole();
        router.push('/login')
      }
      return Promise.reject(e)
    }
  }, [router]);

  const fetchClientAvatar = useCallback(async () => {
    try {
      const { data, status, statusText } = await ClientService.getAvatar()
      if (status === 200) {
        const url = URL.createObjectURL(data);
        // let img = new Image()
        // img.onload = () => {
        //   URL.revokeObjectURL(url)
        //   resolve(img)
        // }
        // img.src = url
        return url;
      }
      throw new Error(`${status}: ${statusText}`)
    } catch (error) {
      return Promise.reject(error)
    }
  }, [])

  const fetchExpert = useCallback(async (): Promise<IExpert> => {
    try {
      const { data, status, statusText } = await ExpertService.getExpert()
      if (status === 200) {
        return data
      }
      // if (response.status === 404) throw new Error('404, Not found');
      // if (response.status === 500) throw new Error('500, internal server error');
      throw new Error(`${status}: ${statusText}`)
    } catch (error) {
      const e = error as AxiosError;
      if (e.status === 401 || e.status === 403) {
        removeRole();
        router.push('/login')
      }
      return Promise.reject(e)
    }
  }, [router]);

  const fetchExpertAvatar = useCallback(async (id: number) => {
    if (!id) {
      return
    }
    try {
      const { data, status, statusText } = await ExpertService.getAvatar(id)
      if (status === 200) {
        const url = URL.createObjectURL(data);
        return url;
      }
      throw new Error(`${status}: ${statusText}`);
    } catch (err) {
      return Promise.reject(err)
    }
  }, []);

/*
  isError
  error
  isSuccess
  isPending
  data
*/
  const {
    data: clientData,
    // isLoading: isClientDataLoading,
    // isError: isClientDataError,
    // isSuccess: isClientDataSuccess
  } = useQuery({
    queryKey: ['clientData'],
    queryFn: fetchClient,
    enabled: isClient(),
    refetchInterval: 10000, /* рефетч данных каждые 10 секунд */
  });

  const {
    data: clientBooks,
    refetch: refetchBooks,
  } = useQuery({
    queryKey: ['clientBooks'],
    queryFn: fetchClientBooks,
    enabled: isClient(),
    refetchInterval: 10000, /* рефетч данных каждые 10 секунд */
  });

  const {
    data: clientAvatar,
  } = useQuery({
    queryKey: ['clientAvatar'],
    queryFn: fetchClientAvatar,
    enabled: Boolean(clientData)
  });

  const {
    data: expertData,
    refetch: refetchExpertData,
  } = useQuery({
    queryKey: ['expertData'],
    queryFn: fetchExpert,
    enabled: isExpert(),
    refetchInterval: 10000, /* рефетч данных 10 секунд */
  });

  const {
    data: expertAvatar,
  } = useQuery({
    queryKey: ['expertAvatar', expertData?.id],
    queryFn: expertData ? () => fetchExpertAvatar(expertData.id) : () => '',
    enabled: Boolean(expertData)
  });

  useEffect(() => {
    if (clientData) {
      clientProfileDispatch({key: 'name', value: clientData.name});
      clientProfileDispatch({key: 'email', value: clientData.email});
      clientProfileDispatch({key: 'sex', value: clientData.sex});
      clientProfileDispatch({key: 'birthday', value: clientData.birthday});
      clientProfileDispatch({key: 'notificationMethods', value: clientData.notificationMethods});
      clientProfileDispatch({key: 'commentAnonymously', value: clientData.commentAnonymously});
    }
  }, [clientData]);

  useEffect(() => {
    if (expertData) {
      expertProfileDispatch({key: 'notificationMethods', value: expertData.notificationMethods})
    }
  }, [expertData]);

  // Добавим обработку успешной оплаты
  useEffect(() => {
    const handlePaymentReturn = async () => {
      // 1. Проверяем параметры URL чтобы убедиться, что это возврат с платежа
      if (!clientData) return;

      const urlParams = new URLSearchParams(window.location.search);
      const isPaymentReturn = urlParams.has('payment_return');
      if (!isPaymentReturn) return;

      const paymentData = ClientService.getPendingPayment();

      // Если это не возврат с платежа - выходим
      if (!isPaymentReturn) return;

      // 2. Получаем данные о платеже
      if (!paymentData) {
        window.history.replaceState({}, '', window.location.pathname);
        return;
      }
      try {
        // 4. Проверяем, что данные не старше 1 часа
        if (Date.now() - paymentData.timestamp > 3600000) {
          ClientService.clearPendingPayment();
          window.history.replaceState({}, '', window.location.pathname);
          return;
        }

        // 5. Подготавливаем уведомление
        const { promise, resolve } = createPromiseManipulator();
        toast.promise(promise, {
          loading: 'Подтверждение платежа...',
          success: <b>Баланс успешно пополнен на {paymentData.amount} ₽!</b>,
          error: <b>Не удалось подтвердить платеж</b>,
        });

        // 6. Вычисляем новый баланс
        const newBalance = (clientData.balance || 0) + paymentData.amount;

        // 7. Обновляем баланс на сервере
        await ClientService.updateClientBalance(
          paymentData.clientId,
          newBalance,
          clientData
        );

        // 8. Очищаем данные и URL
        ClientService.clearPendingPayment();
        window.history.replaceState({}, '', window.location.pathname);

        // 9. Обновляем данные клиента
        // await refetchClientData();

        resolve();
      } catch (error) {
        console.error('Ошибка обработки платежа:', error);
        // Показываем ошибку только если это действительно был платеж
        toast.error('Не удалось подтвердить платеж. Пожалуйста, обратитесь в поддержку.');
      }
    };

    handlePaymentReturn();
  }, [clientData]);

  const handleClientAvatarChange = useCallback(async (file: File) => {
    if (!file) {
      return
    }

    const formData = new FormData();
    formData.append('file', file);

    const { promise, reject, resolve } = createPromiseManipulator();
    toast.promise(promise, {
      loading: 'Сохранение аватара...',
      success: <b>Аватар сохранен</b>,
      error: <b>Не получилось сохранить аватар</b>,
    });
    try {
      const { data, status } = await ClientService.saveAvatar(formData);
      if (status === 200) {
        resolve();
        return data
      }
    } catch {
      reject()
    }
  }, [])
  const onClientNameChange = useCallback((value: IClient['name']) => {
    clientProfileDispatch({key: 'name', value})
  }, [])
  const onClientEmailChange = useCallback((value: IClient['email']) => {
    clientProfileDispatch({key: 'email', value})
  }, [])
  const onClientBirthdayChange = useCallback((value: IClient['birthday']) => {
    clientProfileDispatch({key: 'birthday', value})
  }, [])
  const onClientSexChange = useCallback((value: IClient['sex']) => {
    clientProfileDispatch({key: 'sex', value})
  }, [])
  const onClientAnonChange = useCallback((value: IClient['commentAnonymously']) => {
    clientProfileDispatch({key: 'commentAnonymously', value})
  }, [])
  const onClientNotifiesChange = useCallback((value: IClient['notificationMethods']) => {
    clientProfileDispatch({key: 'notificationMethods', value})
  }, [])

  const onExpertNotifiesChange = useCallback((value: IExpert['notificationMethods']) => {
    expertProfileDispatch({key: 'notificationMethods', value})
  }, [])

  const saveChanges = async () => {
    let payload;
    if (clientData) {
      payload = clientProfileState
    }
    if(expertData) {
      payload = expertProfileState
    }
    if (!payload) {
      return
    }
    const { promise, reject, resolve } = createPromiseManipulator()
    toast.promise(promise, {
      loading: 'Сохранение данных...',
      success: <b>Новые данные сохранены</b>,
      error: <b>Не получилось сохранить данные</b>,
    });
    try {
      setIsSaveProcess(true)
      if (isClient()) {
        const { data, status, statusText } = await ClientService.saveClient(payload)
        if (status === 200) {
          resolve()
          return data
        }
        throw new Error(`${status}: ${statusText}`)
      } else if (isExpert()) {
        const { data, status, statusText } = await ExpertService.saveExpert(payload)
        if (status === 200) {
          resolve()
          return data
        }
        throw new Error(`${status}: ${statusText}`)
      }
    } catch (error) {
      reject()
      return Promise.reject(error)
    } finally {
      setIsSaveProcess(false)
    }
  }

  const logout = async () => {
    try {
      await AuthService.logout();
    } finally {
      removeRole();
      router.push('/');
    }
  }

  return (
    <div className="flex flex-col justify-between gap-5 md:flex-row">
      <aside className="md:w-1/3 flex flex-col justify-between">
        <div className="md:mb-28">
          <h1 className="text-[28px] leading-none font-serif mb-8">
            {clientData && clientProfileState.name}
            {expertData && expertData.name}
          </h1>
          <UserAside onChoice={key => setNavKey(key)} />
        </div>
        <div className="hidden md:block max-w-52">
          <Button
            compact
            secondary
            outlined
            onClick={logout}
          >
            Выйти
          </Button>
          <br />
          {navKey === USER_NAV_LINKS.PROFILE && (
            <Button
              compact
              process={isSaveProcess}
              onClick={saveChanges}
            >
              Сохранить изменения
            </Button>
          )}
        </div>
      </aside>

      <div className="md:w-1/3">
        {navKey === USER_NAV_LINKS.BALANCE && (
          <>
            {clientData && (
              <ClientBalance
                balance={clientData.balance}
                clientId={clientData.id}
              />
            )}
            {expertData && (
              <ExpertBalance balance={expertData.balance} />
            )}
          </>
        )}

        {navKey === USER_NAV_LINKS.SESSIONS && (
          <>
            {clientBooks && (
              <ClientFutureSessions books={clientBooks || []} refetch={refetchBooks} />
            )}
            {expertData && (
              <ExpertCommingRequiests schedule={expertData.schedule} refetch={refetchExpertData} />
            )}
          </>
        )}

        {navKey === USER_NAV_LINKS.PROFILE && (
          <>
            {clientData && (
              <ClientPersonal
                name={clientData.name}
                avatar={clientAvatar}
                birthday={formateBirthday(clientData.birthday)}
                sex={clientData.sex}
                commentAnonymously={clientData.commentAnonymously}
                onAvatarChange={handleClientAvatarChange}
                onNameChange={onClientNameChange}
                onBirthdayChange={onClientBirthdayChange}
                onSexChange={onClientSexChange}
                onAnonChange={onClientAnonChange}
              />
            )}
            {expertData && (
              <ExpertPersonal
                name={expertData.name}
                avatar={expertAvatar}
                categories={expertData.categories}
                speciality={expertData.speciality}
                brief={expertData.brief}
                description={expertData.description}
                slogan={expertData.slogan}
              />
            )}
          </>
        )}
      </div>

      <div className="md:w-1/3 flex flex-col">
        {navKey === USER_NAV_LINKS.BALANCE && (
          <>
            {clientData && (
              <ClientExperts experts={clientData.experts} />
            )}
            {expertData && (
              <ExpertPaymentHistory />
            )}
          </>
        )}

        {navKey === USER_NAV_LINKS.SESSIONS && (
          <>
            {clientData && (
              <ClientLastSessions />
            )}
            {expertData && (
              <ExpertFutureSessions schedule={expertData.schedule} refetch={refetchExpertData} />
            )}
          </>
        )}

        {navKey === USER_NAV_LINKS.PROFILE && (
          <>
            {clientData && (
              <>
                <ClientContacts
                  phone={clientData.phone}
                  defaultEmailValue={clientData.email}
                  onEmailChange={onClientEmailChange}
                />
                <ClientNotifies
                  defaultValues={clientData.notificationMethods}
                  onChange={onClientNotifiesChange}
                />
              </>
            )}
            {expertData && (
              <div>
                <ExpertContacts
                  phone={expertData.phone}
                  email={expertData.email}
                />
                <br /><br />
                <ExpertProfileSchedule
                  data={expertData.schedule}
                  expertId={expertData.id}
                  refetch={refetchExpertData}
                />
                <br /><br />
                <ExpertNotifies
                  defaultValues={expertData.notificationMethods}
                  onChange={onExpertNotifiesChange}
                />
              </div>
            )}
          </>
        )}
      </div>

      <Toaster/>
    </div>
  )
}

export default Page
