'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Modal, Auth } from '@/shared/ui'
import { hasRole } from '@/shared/utils'

const LoginPage = () => {
  const router = useRouter();

  useEffect(() => {
    if (hasRole()) {
      router.push('/profile')
    }
  }, [router]);

  return (
    <Modal
      title="Вход или регистрация"
      open={true}
      onClose={() => router.back()}
    >
      <Auth onComplete={() => {
        router.push('/profile')
      }} />
    </Modal>
  );
};

export default LoginPage