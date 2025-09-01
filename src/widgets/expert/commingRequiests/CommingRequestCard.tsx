import toast from 'react-hot-toast';
import { FC, useState } from 'react';
import dayjs from 'dayjs';
import durationPlugin from 'dayjs/plugin/duration';
import 'dayjs/locale/ru';
import { IExpertBook } from '@/shared/types';
import { Modal, Button, Icon } from '@/shared/ui';
import { ExpertService } from '@/shared/services';

dayjs.extend(durationPlugin);

interface IProps {
  book: IExpertBook,
  refetch?: () => void,
}

const CommingRequestCard:FC<IProps> = ({
  book: {
    id,
    start,
    end,
    client: {
      name,
      birthday,
      message
    }
  },
  refetch = () => {}
}) => {
  const shortedName = name.split(' ')[0] + ' ' + name.split(' ')[1].slice(0,1) + '.';
  const [cancelingModalOpen, setCancelingModalOpen] = useState(false);
  const [cancelingReasonText, setCancelingReasonText] = useState('');

  const handleAcceptBook = async () => {
    try {
      await ExpertService.acceptBook(id);
      toast.success('Заявка одобрена. Отобразится в разделе Консультации');
      refetch();
    } catch {
      toast.error('Ошибка принятия заявки');
    } finally {
      setCancelingModalOpen(false);
      setCancelingReasonText('');
    }
  };

  const handleCancelBook = async () => {
    try {
      await ExpertService.cancelBook(id, cancelingReasonText);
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
    <div className="bg-[#EBE6F1] rounded-[10px] p-4">
      <div className="flex justify-between items-center mb-2">
        <div className="text-[#858493] text-sm leading-none">
          {dayjs(start).locale('ru').format('DD MMMM YYYY')}
          {' '}в{' '}
          {dayjs(start).format('HH:mm')}
        </div>
        <div className="text-white text-[12px] leading-none px-[10px] pt-[7px] pb-[6px] bg-[#6D974C] rounded-3xl">
          ВИДЕО
        </div>
      </div>

      <div className="flex justify-between mb-4">
        <div className="flex justify-between items-center gap-4">
          <Icon type='anonym' color='#1E1D2B' />
          <div>
            <div className="font-serif">
              {shortedName}
            </div>
            <div className="text-[#858493] text-sm leading-none">
              {dayjs().year() - dayjs(birthday).year()}
              {' '}лет
            </div>
          </div>
        </div>
        <div className="font-serif">
          {dayjs.duration(dayjs(end).diff(dayjs(start))).format('mm')}
          {' '}
          минут
        </div>
      </div>

      <div className="text-sm">
        {message}
      </div>

      <div className="my-4 flex justify-between items-center gap-4">
        <div className='w-1/2'>
          <Button
            compact
            style={{background: '#1E1D2B', color: '#fff'}}
            onClick={() => setCancelingModalOpen(true)}
          >
            Отклонить
          </Button>
        </div>
        <div className='w-1/2'>
          <Button
            compact
            onClick={handleAcceptBook}
          >
            Принять
          </Button>
        </div>
      </div>

      <div className="text-[#858493] text-xs leading-none">
        Вы сможете перейти в сеанс за 10 минут до начала
      </div>

      <Modal
        title="Отмена консультации"
        open={cancelingModalOpen}
        onClose={() => setCancelingModalOpen(false)}
        titleBackground='#FCF9F7'
        contentBackground='#F0E7E1'
      >
        <div className="p-4">
          <div className="leading-5">
            Сообщите {shortedName} почему вам пришлось отменить консультацию:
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

export default CommingRequestCard