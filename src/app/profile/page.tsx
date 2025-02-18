// import { cookies, headers } from 'next/headers'
// import { redirect } from 'next/navigation'
import Conent from './PageContent'

const Page = async () => {
  // const cookieStore = await cookies()
  // const role = cookieStore.get('role')
  // const headersList = await headers()
  // const pathname = headersList.get('x-pathname')  

  return (
    <Conent />
  )
}

export default Page
