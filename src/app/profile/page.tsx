import PageContent from './page.content'
//import { cookies } from 'next/headers'

const Page = async () => {
  // const cookieStore = await cookies()
  // const role = cookieStore.get('role')
  
  // const headersList = await headers()
  // const pathname = headersList.get('x-pathname')  

  return (
    <PageContent />
  )
}

export default Page
