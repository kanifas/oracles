import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import Conent from './PageContent'
import { ROLE } from '@/shared/const'

const Page = async () => {
  const cookieStore = await cookies()
  const role = cookieStore.get('role')
  const headersList = await headers()
  const pathname = headersList.get('x-pathname')  
  

  // if (pathname === '/profile' && role?.value !== ROLE.CLIENT && role?.value !== ROLE.EXPERT) {
  //   console.log('++++++++++++++++++ FROM PROFILE');
  //   redirect('/login')
  // }

  return (
    <Conent />
  )
}

export default Page
