'use client'
import { FC, useState } from 'react'
import { Button } from '@/shared/ui'
import { IClient } from '@/shared/types'
import { useMutation } from '@tanstack/react-query'
import { ClientService } from '@/shared/services'
import toast from 'react-hot-toast'
import { createPromiseManipulator } from '@/shared/utils'

type IProps = Pick<IClient, 'balance'> & {
  clientId?: string | number;
};

const ClientBalance: FC<IProps> = ({ balance = 0, clientId }) => {
  const [rawAmount, setRawAmount] = useState('1000')
  const [isProcessing, setIsProcessing] = useState(false)

  const handleAmountChange = (value: string) => {
    const cleanValue = value.replace(/\D/g, '')
    setRawAmount(cleanValue)
  }

  const handleQuickAmount = (value: number) => {
    setRawAmount(String(value))
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { mutate: generatePaymentLink } = useMutation({
        mutationFn: async () => {
      const { promise, resolve, reject } = createPromiseManipulator()
      const numericAmount = Number(rawAmount)
      debugger
      toast.promise(promise, {
        loading: 'Подготовка платежа...',
        success: 'Перенаправляем на страницу оплаты',
        error: 'Ошибка при создании платежа'
      })

      try {
        debugger
        const response = await ClientService.generatePaymentLink(numericAmount)
        if (response.status === 200 && response.data?.link) {
          resolve()
          return response.data.link
        }
        debugger
        reject()
        throw new Error('Не удалось получить ссылку для оплаты')
      } catch (error) {
        reject()
        throw error
      }
    },
    // onSuccess: (paymentUrl) => {
    //   if (paymentUrl) {
    //   window.location.href = paymentUrl
    // }},
    onSuccess: (paymentUrl) => {
      if (paymentUrl) {
        // Добавляем сумму платежа в URL для возврата
        const returnUrl = new URL(paymentUrl);
        returnUrl.searchParams.append('return_amount', rawAmount);
        window.location.href = returnUrl.toString();
      }
    },
    onError: (error) => {
      console.error('Payment error:', error)
      toast.error('Произошла ошибка при попытке оплаты')
    }
  });

   const handlePayment = async () => {
    const numericAmount = Number(rawAmount);

    // Валидация суммы
    if (isNaN(numericAmount) || numericAmount <= 0) {
      toast.error('Пожалуйста, укажите корректную сумму');
      return;
    }

    if (numericAmount < 100) {
      toast.error('Минимальная сумма пополнения 100 ₽');
      return;
    }

    // Проверяем clientId (вместо clientData.id)
    if (!clientId) {
      toast.error('Не удалось идентифицировать клиента');
      return;
    }

    const { promise, resolve, reject } = createPromiseManipulator();
    try {
      // Сохраняем данные о платеже
      ClientService.setPendingPayment(numericAmount, clientId);

      setIsProcessing(true);

      toast.promise(promise, {
        loading: 'Подготовка платежа...',
        success: 'Перенаправляем на страницу оплаты',
        error: 'Ошибка при создании платежа'
      });

      const response = await ClientService.generatePaymentLink(numericAmount);

      if (response.status === 200 && response.data?.link) {
        resolve();
        window.location.href = response.data.link;
      } else {
        throw new Error('Не удалось получить ссылку для оплаты');
      }
    } catch (error) {
      reject();
      ClientService.clearPendingPayment();
      setIsProcessing(false);
      console.error('Payment error:', error);
      toast.error('Произошла ошибка при попытке оплаты');
    }
  };

  const formattedBalance = new Intl.NumberFormat('ru-RU').format(balance)
  const formattedInputValue = new Intl.NumberFormat('ru-RU').format(Number(rawAmount))

  return (
    <div>
      <h2 className="text-xl leading-none font-serif mb-4">
        Баланс аккаунта
      </h2>

      <div className="bg-peach p-4 rounded-[10px] mb-4">
        <div className="text-[#858493] text-sm leading-4 mb-1">
          Прямо сейчас на вашем счёте
        </div>

        <div className="text-[28px] font-normal font-serif mb-[18px]">
          {formattedBalance} ₽
        </div>

        <div className="">
          <div className="text-base mb-2">Сумма пополнения</div>
          <div className="relative">
            <input
              type="text"
              onChange={(e) => handleAmountChange(e.target.value)}
              value={formattedInputValue}
              className="w-full p-2 border rounded-[8px] pr-10"
              inputMode="numeric"
            />
            <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">
              ₽
            </span>
          </div>
        </div>
      </div>

      <div className="flex justify-between">
        <Button
          secondary
          compact
          inline
          style={{width: '30%'}}
          onClick={() => handleQuickAmount(700)}
        >
          700 ₽
        </Button>
        <Button
          secondary
          compact
          inline
          style={{width: '30%'}}
          onClick={() => handleQuickAmount(1500)}
        >
          1500 ₽
        </Button>
        <Button
          secondary
          compact
          inline
          style={{width: '30%'}}
          onClick={() => handleQuickAmount(4000)}
        >
          4000 ₽
        </Button>
      </div>

      <Button
        className="mt-10"
        compact
        onClick={handlePayment}
        disabled={isProcessing}
      >
        {isProcessing ? 'Обработка...' : 'Пополнить банковской картой'}
      </Button>
    </div>
  )
}

export default ClientBalance