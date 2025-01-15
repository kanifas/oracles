'use client'

import axios from 'axios'
import useSWR from 'swr'
import {
  UserAside,
  UserPersonal,
  UserContacts,
  UserNotifies,
  FutureSessions,
  LastSessions,
  Balance,
  ClientExperts,
} from '@/widgets'
import { Button } from '@/shared/ui'

import { useState } from 'react'

import { USER_NAV_LINKS } from '@/shared/const'

const AccountPage = () => {
  const [navKey, setNavKey] = useState(USER_NAV_LINKS.PROFILE)
  
  const { data: userDataFetchResult /*, error, isLoading, isValidating*/ } = useSWR('/mock/client.json', async () => {
    return axios.get('/mock/client.json')
  })

  const userData = userDataFetchResult?.data || {}

  return (
    <div className="
      flex
      flex-col
      justify-between
      gap-4      
      md:flex-row
    ">
      <aside className="md:w-1/3 flex flex-col justify-between">
        <div className="md:mb-28">
          <h1 className="text-[28px] leading-none font-serif mb-8">Лили Иванова</h1>
          <UserAside onChoice={k => setNavKey(k)} />
        </div>
        <div className="hidden md:block max-w-52">
          <Button compact secondary>Выйти</Button>
        </div>
      </aside>

      <div className="md:w-1/3">
        {navKey === USER_NAV_LINKS.BALANCE && (
          <>
            <Balance />
          </>
        )}

        {navKey === USER_NAV_LINKS.SESSIONS && (
          <>
            <FutureSessions />
          </>
        )}

        {navKey === USER_NAV_LINKS.PROFILE && (
          <>
            <UserPersonal data={userData} />
          </>
        )}
      </div>

      <div className="md:w-1/3 flex flex-col justify-between">
        {navKey === USER_NAV_LINKS.BALANCE && (
          <>
            <ClientExperts />
          </>
        )}

        {navKey === USER_NAV_LINKS.SESSIONS && (
          <>
            <LastSessions />
          </>
        )}

        {navKey === USER_NAV_LINKS.PROFILE && (
          <>
            <UserContacts phone={userData.phone} email={userData.email} />
            <UserNotifies />
          </>
        )}
      </div>
    </div>
  )
}

export default AccountPage
