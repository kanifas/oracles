'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Modal, Auth } from '@/shared/ui'
import { hasRole } from '@/shared/utils'

const LoginPage = () => {
  const router = useRouter();
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (hasRole()) {
      router.push('/profile')
    }
  }, [router]);

  if (hasRole()) {
    return null
  }

  return (
    <Modal
      title="Вход или регистрация"
      open={open}
      onClose={() => router.back()}
    >
      <Auth onComplete={() => {
        setOpen(false);
        router.push('/profile');
      }} />
    </Modal>
  );
};

export default LoginPage