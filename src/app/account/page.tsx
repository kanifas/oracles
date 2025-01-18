'use client'

// import axios from 'axios'
import { useCookies } from 'react-cookie'
import { useState, useEffect } from 'react'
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
} from '@/widgets'
import { Button } from '@/shared/ui'
import type { InferGetServerSidePropsType, GetServerSideProps } from 'next'
import { USER_NAV_LINKS, API, ROLE, } from '@/shared/const'
import { IClient, IExpert } from '@/shared/types'

const Page = () => {
  const [cookies, setCookie, removeCookie] = useCookies(['role'])
  const [navKey, setNavKey] = useState(USER_NAV_LINKS.PROFILE)
  const [clientData, setClientData] = useState<IClient | null>(null)
  const [expertData, setExpertData] = useState<IExpert | null>(null)

  useEffect(() => {
    if (cookies.role === ROLE.CLIENT) {
      const fetchClient = async () => {
        try {
          const res = await fetch(API.GET_CLIENT, /*{ cache: 'force-cache' }*/)
          const data = await res.json()
          console.log('=================== Client Data ======================');        
          setClientData(data)
        } catch(err) {
          console.log('=================== Error client data ======================');        
          console.log(err);
        }
      }
      fetchClient()
    }
    
    if (cookies.role === ROLE.EXPERT) {
      const fetchExpert = async () => {
        try {
          const res = await fetch(API.GET_EXPERT, /*{ cache: 'force-cache' }*/)
          const data = await res.json()
          console.log('=================== Expert Data ======================');        
          setExpertData(data)
        } catch(err) {
          console.log('=================== Error expert data ======================');        
          console.log(err);
        }
      }
      fetchExpert()
    }    
  }, [cookies])
  
  console.log(clientData, expertData)
  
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
              <ClientFutureSessions futureSessions={clientData.futureSessions} />
            )}
            {expertData && (
              <ExpertCommingRequiests comingRequests={expertData.comingRequests} />
            )}
          </>
        )}

        {navKey === USER_NAV_LINKS.PROFILE && (
          <>
            {clientData && (
              <ClientPersonal
                name={clientData.name}
                avatar={clientData.avatar}
                birthday={clientData.birthday}
                sex={clientData.sex}
                isCommentAnonymously={clientData.isCommentAnonymously}
              />
            )}
            {expertData && (
              <ExpertPersonal
                name={expertData.name}
                avatar={expertData.avatar}
                birthday={expertData.birthday}
                sex={expertData.sex}
                categories={expertData.categories}
                specialty={expertData.specialty}
                brief={expertData.brief}
                description={expertData.description}
                slogan={expertData.slogan}
                voice={expertData.voice}
                rating={expertData.rating}
              />
            )}
          </>
        )}
      </div>

      <div className="md:w-1/3 flex flex-col justify-between">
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
              <ClientLastSessions lastSessions={clientData.lastSessions} />
            )}
            {expertData && (
              <ExpertFutureSessions futureSessions={expertData.futureSessions} />
            )}
          </>
        )}

        {navKey === USER_NAV_LINKS.PROFILE && (
          <>
            {clientData && (
              <>
                <ClientContacts phone={clientData.phone} email={clientData.email} />
                <ClientNotifies />
              </>
            )}
            {expertData && (
              <>
                <ExpertContacts phone={expertData.phone} email={expertData.email} />
                <ExpertNotifies />
              </>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Page
