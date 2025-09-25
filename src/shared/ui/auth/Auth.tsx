'use client'

import { AxiosError } from 'axios'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useRef, useState, KeyboardEvent, useCallback, FC } from 'react'
import { AuthService } from '@/shared/services/AuthService'
import { InputPhone, Button, SmsCode } from '@/shared/ui'
import { isClientByValue, setRole } from '@/shared/utils'
import { Icon } from '@/shared/ui';

enum EUserType {
  Client = 'client',
  Expert = 'expert',
}

enum EStep {
  Phone,
  Code,
}

interface IProps {
  onComplete: () => void
}

const Auth:FC<IProps> = ({
  onComplete = () => {}
}) => {
  const RESEND_CODE_SECONDS = 60
  const router = useRouter()
  const searchParams = useSearchParams()
  const [key, setKey] = useState(Math.random())
  const [userType, setUserType] = useState<EUserType>(EUserType.Client)
  const [step, setStep] = useState<EStep>(EStep.Phone)
  const [isGetCodeButtonDisabled, setIsGetCodeButtonDisabled] = useState(true)
  const timerRef = useRef<number>(0)
  const [, setSeconds] = useState(RESEND_CODE_SECONDS)
  const [codeStepText, setCodeStepText] = useState('')
  const [isCodeComplete, setIsCodeComplete] = useState(false)
  const [helpText, setHelpText] = useState<string | null>(null)
  const [errorText, setErrorText] = useState<string | null>(null)
  const [phone, setPhone] = useState('')
  const [smsCodeKey, setSmsCodeKey] = useState(1)

  const toggleUserType = () => {
    if (userType === EUserType.Client) {
      setUserType(EUserType.Expert)
    } else {
      setUserType(EUserType.Client)
    }
    setKey(Math.random())
  }

  const onChangePhone = (value: string) => {
    setPhone(`+7${value}`);
    if (value.length === 10) {
      setIsGetCodeButtonDisabled(false)
    } else {
      setIsGetCodeButtonDisabled(true)
    }
  }

  const onGetCodeClick = async () => {
    if (isGetCodeButtonDisabled) {
      return
    }

    // Яндекс метрика
    if (typeof window.ym !== undefined) {
      window.ym(100045421,'reachGoal','sms');
    }

    window.clearInterval(timerRef.current);

    setStep(EStep.Code);
    setIsGetCodeButtonDisabled(true);
    setHelpText(null);
    setErrorText(null);
    setIsCodeComplete(false);

    try {
      //const response = await axios.post(API.LOGIN, { phone }, { withCredentials: true })
      const { data, status } = await AuthService.login(phone)

      if (status !== 200 || !data.success) {
        throw new Error('Ошибка')
      }

      timerRef.current = window.setInterval(() => {
        setSeconds(seconds => {
          if (seconds-1 < 0) {
            window.clearInterval(timerRef.current)
            setCodeStepText('Запросите повторную отправку кода, если до текущего момента не получили СМС.')
            setIsGetCodeButtonDisabled(false)
            setSmsCodeKey(Math.random())
            setIsCodeComplete(false)
            setHelpText(null)
            return RESEND_CODE_SECONDS
          }
          setCodeStepText(`Код отправлен. Повторная отправка возможна через ${seconds-1} секунд.`)
          return seconds-1
        })
      }, 1000)
    } catch (error) {
      const e = error as AxiosError
      setErrorText(e.message)
      setHelpText(null)
      setIsGetCodeButtonDisabled(false)
      setIsCodeComplete(false)
    }
  }

  const onSmsCodeComplete = useCallback(async (code: string) => {
    setIsCodeComplete(true)
    try {
      const { data, status } = await AuthService.login(phone, code);
      if (status === 200 && data.success) {
        setRole(data.role);
        if (isClientByValue(data.role) && searchParams.get('expert')) {
          // Если юзер - Клиент, и он пришёл сюда с попытки бронирования, будучи не залогиненным,
          // а об этом говорит параметр expert (expertId),
          // то кидаем его на страницу Эксперта с параметром restore,
          // чтобы там попытаться восстановить из localStorage
          router.replace(`/experts/${searchParams.get('expert')}?restore`)
          // Здесь onComplete() не вызываем, потому что эта внешняя функция редиректит на профиль
        } else {
          onComplete();
        }
      } else if (!data.success) {
        throw Error('Некорректный SMS код')
      }
    } catch (error) {
      const e = error as AxiosError
      setErrorText(e.message);
      setIsCodeComplete(false);
    } finally {
      setHelpText(null);
      setIsGetCodeButtonDisabled(false);
      setSmsCodeKey(Math.random());
    }
  }, [phone, onComplete, router, searchParams]);

  const onKeyDownPhone = (event: KeyboardEvent) => {
    if ((event.code === 'Enter' || event.code === 'NumpadEnter') && !isGetCodeButtonDisabled) {
      onGetCodeClick()
    }
  }

  return (
    <div className="bg-peach px-4 pt-4 pb-9">
      {step === EStep.Phone && (
        <>
          <div className="mb-2">Введите ваш номер телефона</div>
          <InputPhone
            key={key}
            focus
            onChange={onChangePhone}
            onKeyDown={onKeyDownPhone}
          />
        </>
      )}

      {step === EStep.Code && (
        <>
          {
            !isCodeComplete
            ? (
              <>
                <div className="mb-2">Введите код из СМС-сообщения</div>
                {/* smsCodeKey это рандом для обновления (сброса) компонента */}
                <SmsCode key={smsCodeKey} disabled={isCodeComplete} onComplete={onSmsCodeComplete} />
                {helpText && <div className='mt-2'>{helpText}</div>}
              </>
            )
            : (
              <div className="flex justify-center items-center py-5">
                <Icon type="spiner" />
              </div>
            )
          }
        </>
      )}

      {errorText && (
        <>
          <div className="text-red-500 mt-2">{errorText}</div>
        </>
      )}

      {!isCodeComplete && (
        <Button
          className="mt-4 mb-8"
          secondary
          compact
          disabled={isGetCodeButtonDisabled}
          onClick={onGetCodeClick}
        >
          {step === EStep.Phone ? 'Получить код в СМС' : 'Запросить код снова'}
        </Button>
      )}

      <div className="text-[#858493] text-sm leading-[16px] mb-7 text-center">
        {step === EStep.Phone && userType === EUserType.Client && (
          <>
            Создавая аккаунт, вы полностью соглашаетесь с{' '}
            <Link
              href="/user_agreement"
              className="font-bold"
              target="_blank"
            >
              Условиями
            </Link> и{' '}
            <Link
              href="/privacy_policy"
              className="font-bold"
              target='_blank'
            >
              Политикой конфиденциальности
            </Link> сервиса Oracles.ru
          </>
        )}

        {step === EStep.Phone && userType === EUserType.Expert && (
          <>
            Для регистрации в качестве эксперта напишите нам на почту{' '}
            <Link href="mailto:info@oracles.ru" className="font-bold" target="_blank">
              info@oracles.ru
            </Link>
          </>
        )}

        {step === EStep.Code && codeStepText}
      </div>

      {step === EStep.Phone && (
        <div
          className="text-[#6D974C] cursor-pointer text-center font-semibold"
          onClick={toggleUserType}
        >
          {userType === EUserType.Client ? 'Войти как эксперт' : 'Войти как пользователь сервиса'}
        </div>
      )}
    </div>
  )
}

export default Auth
