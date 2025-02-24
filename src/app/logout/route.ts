import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'


export async function GET() {
  await fetch(`${process.env.NEXT_SERVER_API_URL}/logout`, {
    cache: 'no-store',
  })

  const cookieStore = await cookies()
  cookieStore.delete('role')

  redirect('/')
}
