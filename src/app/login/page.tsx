'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Modal, Auth } from '@/shared/ui'
import { hasRole } from '@/shared/utils'

const isCSR = typeof window !== 'undefined';

const LoginPage = () => {
  const router = useRouter()
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (hasRole()) {
      router.push('/profile')
    }
  }, [router]);

  /* Избавляемся от секундного появления модалки  */
  if (!isCSR) {
    return null
  }

  if (hasRole()) {
    return null
  }

  return (
    <div className="min-h-screen">
      <Modal
        title="Вход или регистрация"
        open={open}
        onClose={() => {
          router.back();
          // Если закрываем форму логина и попадаем в профиль, то переброс на главную
          // setTimeout(() => {
          //   if (location.pathname.includes('profile')) {
          //     router.push('/')
          //   }
          // }, 10)
        }}
      >
        <Auth onComplete={() => {
          setOpen(false);
          router.push('/profile');
        }} />
      </Modal>
    </div>
  );
};

export default LoginPage