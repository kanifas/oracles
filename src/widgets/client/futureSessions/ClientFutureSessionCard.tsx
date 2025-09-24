import toast from 'react-hot-toast';
import { FC, useEffect, useRef, useState } from 'react';
import dayjs from 'dayjs';
import durationPlugin from 'dayjs/plugin/duration';
import 'dayjs/locale/ru';
import { IClientBook } from '@/shared/types';
import { Modal, Button, Icon, Rating } from '@/shared/ui';
import { ClientService } from '@/shared/services';

dayjs.extend(durationPlugin);

interface IProps {
  book: IClientBook
  rating?: number
  refetch?: () => void
}

const ClientFutureSessionCard:FC<IProps> = ({
  book: {
    id,
    // expertId,
    start,
    // fin,
    status,
    // sessionType,
    // clientMessage,
    expertName,
    // scheduleRecordId,
  },
  rating,
  refetch = () => {},
}) => {
  const [cancelingModalOpen, setCancelingModalOpen] = useState(false);
  const [cancelingReasonText, setCancelingReasonText] = useState('');
  const [readyToStart, setReadyToStart] = useState(false);
  const checkToStartTimer = useRef<ReturnType<typeof setInterval>>(setInterval(()=>{}));

  useEffect(() => {
    if (dayjs().add(10, 'm').isAfter(dayjs(start))) {
      setReadyToStart(true);
    }
    checkToStartTimer.current = setInterval(() => {
      if (dayjs().add(10, 'm').isAfter(dayjs(start))) {
        setReadyToStart(true);
        clearInterval(checkToStartTimer.current);
      }
    }, 3000);

    return () => clearInterval(checkToStartTimer.current)
  }, [start]);

  const handleCancelBook = async () => {
    try {
      await ClientService.cancelBook(id, cancelingReasonText);
      toast.success('Заявка отменена');
      refetch();
    } catch {
      toast.error('Ошибка отмены заявки');
    } finally {
      setCancelingModalOpen(false);
      setCancelingReasonText('');
    }
  };

  return (
    <div
      className="bg-[#EBE6F1] rounded-[10px] p-4"
      style={{
        pointerEvents: status === 'SUSPENDED' ? 'none' : 'auto',
        opacity: status === 'SUSPENDED' ? '0.5' : '1',
        background: status === 'SUSPENDED' ? '#F7F2EF' : '#EBE6F1',
      }}
    >
      <div className="flex mb-2 gap-4">
        <div
          className='flex justify-center items-center'
          style={{
            width: 100,
            height: 100,
            border: '1px solid',
            borderRadius: 10,
          }}
        >
          <Icon type='anonym' color='#1E1D2B' />
        </div>

        <div className="flex flex-col justify-between gap-4">
          <div className="text-[#6D5390] text-sm leading-none font-semibold">
            {dayjs(start).locale('ru').format('DD MMMM YYYY')}
            {' '}в{' '}
            {dayjs(start).format('HH:mm')}
          </div>
          <div>
            <div className="font-serif leading-none">
              {expertName}
            </div>
            <div className="text-[#858493] text-sm leading-none">
              Специализация
            </div>
          </div>
          {!!rating && <Rating value={rating} />}
        </div>
      </div>

      {status === 'BOOKED' && (
        <>
          <div className="my-4 flex justify-between items-center gap-4">
            <div className='w-1/2'>
              <Button
                compact
                style={{background: '#1E1D2B', color: '#fff'}}
                onClick={() => setCancelingModalOpen(true)}
              >
                Отменить
              </Button>
            </div>
            <div className='w-1/2'>
              <Button
                compact
                secondary
                disabled={!readyToStart}
                href={`/session/${id}`}
              >
                Начать
              </Button>
            </div>
          </div>
          <div className="text-[#858493] text-xs leading-none">
            Вы сможете перейти в сеанс за 10 минут до начала
          </div>
        </>
      )}

      {status === 'SUSPENDED' && (
        <div className="mt-4">
          <Button
            compact
            secondary
          >
            Ожидает подтверждения
          </Button>
        </div>
      )}

      <Modal
        title="Отмена консультации"
        open={cancelingModalOpen}
        onClose={() => setCancelingModalOpen(false)}
        titleBackground='#FCF9F7'
        contentBackground='#F0E7E1'
      >
        <div className="p-4">
          <div className="leading-5">
            Сообщите {expertName} почему вы отменяете консультацию:
          </div>

          <textarea
            autoFocus
            className="border border-solid border-[#1E1D2B] rounded-[10px] w-full p-4 min-h-28 my-4 outline-none block"
            onChange={event => setCancelingReasonText(event.target.value)}
          />

          <Button
            compact
            style={{background: '#1E1D2B', color: '#fff'}}
            onClick={handleCancelBook}
          >
            Отменить консультацию
          </Button>
        </div>
      </Modal>
    </div>
  )
}

export default ClientFutureSessionCard