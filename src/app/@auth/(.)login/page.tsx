'use client'
import { useRouter } from 'next/navigation'
import { Modal, Auth } from '@/shared/ui'

const LoginModal = () => {
  const router = useRouter()

  return (
    <Modal
      title="Вход или регистрация"
      open={true}
      onClose={() => {
        router.back()
        // Если закрываем форму логина и попадаем в профиль, то переброс на главную
        setTimeout(() => {
          if (location.pathname.includes('profile')) {
            router.push('/')
          }
        }, 10)
      }}
    >
      <Auth onComplete={() => router.back()} />
    </Modal>
  );
};

export default LoginModal;