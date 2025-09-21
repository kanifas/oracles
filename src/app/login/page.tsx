'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Modal, Auth } from '@/shared/ui'
import { hasRole } from '@/shared/utils'

const isCSR = typeof window !== 'undefined';

const LoginPage = () => {
  const router = useRouter()
  const [open, setOpen] = useState(true)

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

  return open ? (
    <div className="min-h-screen">
      <Modal
        title="Вход или регистрация"
        open={open}
        onClose={() => {
          router.replace('/')
          setOpen(false);
      }}
      >
        <Auth onComplete={() => {
          router.push('/profile');
          setOpen(false);
        }} />
      </Modal>
    </div>
  ) : null
};

export default LoginPage