'use client'

import { useRouter } from 'next/navigation'
import { Modal, Auth } from '@/shared/ui'

const LoginModal = () => {
  const router = useRouter()

  return (
    <Modal
      title="Вход или регистрация"
      open={true}
      onClose={() => router.back()}
    >
      <Auth onComplete={() => router.back()} />
    </Modal>
  );
};

export default LoginModal;