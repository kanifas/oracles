'use client'

import { useCookies } from 'react-cookie'
import { useRouter } from 'next/navigation'
import { ROLE } from '@/shared/constants'

const Page = () => {
  const router = useRouter()
  const [cookies /*, setCookie, removeCookie*/] = useCookies(['role'])

  if (cookies.role !== ROLE.CLIENT || cookies.role !== ROLE.EXPERT) {
    router.back()
    return null
  }

  return (
    <div className="min-h-screen">

    </div>
  );
};

export default Page