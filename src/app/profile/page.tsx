'use client'

import { AxiosError } from 'axios'
import { useState, useEffect, useReducer, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import toast, { Toaster } from 'react-hot-toast'

// import Image from 'next/image'
// import loadingImage from '@/shared/assets/images/loading.svg'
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
  name: null,
  email: null,
  sex: null,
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
  //const [roleState, setRoleState] = useState<string | null>();
  // const [scheduleDate, setScheduleDate] = useState<Date | null>(new Date())

  useEffect(() => {
    if (!hasRole()) {
      router.push('/login')
    }
  }, [router]);

  const fetchClient = useCallback(async () => {
    try {
      const { data, status, statusText } = await ClientService.getClient()
      if (status === 200) {
        return data
      }
      // if (response.status === 404) throw new Error('404, Not found');
      // if (response.status === 500) throw new Error('500, internal server error');
      throw new Error(`${status}: ${statusText}`)
    } catch (error) {
      const e = error as AxiosError
      if (e.status === 401 || e.status === 403) {
        removeRole();
        router.push('/login')
      }
      return Promise.reject(e)
    }
  }, [router])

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
    enabled: isClient()
  })

  const {
    data: clientAvatar,
    // isLoading: isClientDataLoading,
    // isError: isClientDataError,
    // isSuccess: isClientDataSuccess
  } = useQuery({
    queryKey: ['clientAvatar'],
    queryFn: fetchClientAvatar,
    enabled: Boolean(clientData)
  })

  const {
    data: expertData,
    //isLoading: isExpertDataLoading,
    // isError: isExpertDataError,
    // isSuccess: isExpertDataSuccess
  } = useQuery({
    queryKey: ['expertData'],
    queryFn: fetchExpert,
    enabled: isExpert()
  })

  const {
    data: expertAvatar,
  } = useQuery({
    queryKey: ['expertAvatar', expertData?.id],
    queryFn: expertData ? () => fetchExpertAvatar(expertData.id) : () => '',
    enabled: Boolean(expertData)
  })

  useEffect(() => {
    if (clientData) {
      clientProfileDispatch({key: 'name', value: clientData.name});
      clientProfileDispatch({key: 'email', value: clientData.email});
      clientProfileDispatch({key: 'sex', value: clientData.sex});
      clientProfileDispatch({key: 'birthday', value: clientData.birthday});
      clientProfileDispatch({key: 'notificationMethods', value: clientData.notificationMethods});
      clientProfileDispatch({key: 'commentAnonymously', value: clientData.commentAnonymously});
    }
  }, [clientData])

  useEffect(() => {
    if (expertData) {
      expertProfileDispatch({key: 'notificationMethods', value: expertData.notificationMethods})
    }
  }, [expertData])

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

  useEffect(() => {
    if (clientData) {
      if (!clientData.sessions) {
        clientData.sessions = []
      }

      if (clientData.id == 1695 && !clientData.sessions.find(s => s.id === 845774)) {
        clientData.sessions.push({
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

      if (clientData.id == 1704 && !clientData.sessions.find(s => s.id === 3675627)) {
        clientData.sessions.push({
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

      if (clientData.id == 1905  && !clientData.sessions.find(s => s.id === 4444444)) {
        clientData.sessions.push({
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

      if (clientData.id == 1388  && !clientData.sessions.find(s => s.id === 7346723)) {
        clientData.sessions.push({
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

    if (expertData) {
      if (!expertData.schedule) {
        expertData.schedule = []
      }

      if (expertData.id == 1743 && !expertData.schedule.find(s => s.id === 845774)) {
        expertData.schedule.push({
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

      if (expertData.id == 1708 && !expertData.schedule.find(s => s.id === 3675627)) {
        expertData.schedule.push({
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

      if (expertData.id == 2097 && !expertData.schedule.find(s => s.id === 4444444)) {
        expertData.schedule.push({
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

      if (expertData.id == 1926 && !expertData.schedule.find(s => s.id === 7346723)) {
        expertData.schedule.push({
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
  }, [clientData, expertData])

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
              <ClientBalance balance={clientData.balance} />
            )}
            {expertData && (
              <ExpertBalance balance={expertData.balance} />
            )}
          </>
        )}

        {navKey === USER_NAV_LINKS.SESSIONS && (
          <>
            {clientData && (
              <ClientFutureSessions sessions={clientData.sessions} />
            )}
            {expertData && (
              <ExpertCommingRequiests schedule={expertData.schedule} />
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
              <ClientLastSessions sessions={clientData.sessions} />
            )}
            {expertData && (
              <ExpertFutureSessions schedule={expertData.schedule} />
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
