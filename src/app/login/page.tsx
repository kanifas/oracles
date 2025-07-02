'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Modal, Auth } from '@/shared/ui'
import { hasRole } from '@/shared/utils'

const LoginPage = () => {
  const router = useRouter()

  useEffect(() => {
    if (hasRole()) {
      router.push('/profile')
    }
  }, [router]);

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