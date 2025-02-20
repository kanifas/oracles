'use client'

import { useCookies } from 'react-cookie'
import { useRouter } from 'next/navigation'
import { Modal, Auth } from '@/shared/ui'
import { ROLE } from '@/shared/constants'

const LoginPage = () => {
  const router = useRouter()
  const [cookies /*, setCookie, removeCookie*/] = useCookies(['role'])

  if (cookies.role === ROLE.CLIENT || cookies.role === ROLE.EXPERT) {
    router.push('/profile')
    return null
  }

  return (
    <div className="min-h-screen">
      <Modal
        title="Вход или регистрация"
        open={true}
        onClose={() => {
          router.back()
          // Если закрываем форму логина и попадаем в профиль, то переброс на главную
          // setTimeout(() => {
          //   if (location.pathname.includes('profile')) {
          //     router.push('/')
          //   }
          // }, 10)
        }}
      >
        <Auth onComplete={() => {
          router.push('/profile')
        }} />
      </Modal>
    </div>
  );
};

export default LoginPage