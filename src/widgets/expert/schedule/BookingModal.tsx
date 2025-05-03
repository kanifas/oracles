'use client'

import { useState, useEffect } from 'react';
import { useCallback } from 'react';
import { useCookies } from 'react-cookie';
import { AxiosError } from 'axios';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';

import { ROLE } from '@/shared/constants';

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button as MuiButton,
  useMediaQuery,
  useTheme,
  Box,
  Typography,
  TextField,
  FormControlLabel,
  Checkbox,
  InputAdornment
} from '@mui/material';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ClientService } from '@/shared/services';
import toast from 'react-hot-toast';
import { createPromiseManipulator } from '@/shared/utils';


interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  timeSlot: string;
  expertId: string;
  recordId: string | number;
  price: number;
}

const BookingModal = ({ 
  open, 
  onClose, 
  timeSlot, 
  expertId, 
  recordId,
  price = 2400.00 
}: BookingModalProps) => {
    const router = useRouter();
    const [cookies] = useCookies(['role']);
    
    const fetchClient = useCallback(async () => {
      try {
        const { data, status, statusText } = await ClientService.getClient();
        if (status === 200) {
          return data;
        }
        throw new Error(`${status}: ${statusText}`);
      } catch (error) {
        const e = error as AxiosError;
        if (e.status === 401 || e.status === 403) {
          router.replace('/login');
        }
        return Promise.reject(e);
      }
    }, [router]);

    const { data: clientData } = useQuery({
        queryKey: ['clientData'],
        queryFn: fetchClient,
        enabled: cookies.role === ROLE.CLIENT
    });    
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
    const [comment, setComment] = useState('');

    const [cardNumber, setCardNumber] = useState('');
    const [cardExpiry, setCardExpiry] = useState('');
    const [cardCVC, setCardCVC] = useState('');
    const [cardHolder, setCardHolder] = useState('');

    const [cardNumberError, setCardNumberError] = useState('');
    const [cardExpiryError, setCardExpiryError] = useState('');
    const [cardCVCError, setCardCVCError] = useState('');
    const [cardHolderError, setCardHolderError] = useState('');

    // Показывать ошибки после фокуса
    const [cardNumberTouched, setCardNumberTouched] = useState(false);
    const [cardExpiryTouched, setCardExpiryTouched] = useState(false);
    const [cardCVCTouched, setCardCVCTouched] = useState(false);
    const [cardHolderTouched, setCardHolderTouched] = useState(false);
    
    
    const [sendReceipt, setSendReceipt] = useState(false);
    const [email, setEmail] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);


    // Валидация карты
    const validateCardNumber = (value: string) => {
        const cleanValue = value.replace(/\s/g, '');
        if (!cleanValue) {
          return 'Обязательное поле';
        }
        if (cleanValue.length < 16 || cleanValue.length > 16) {
          return 'Неверно введенное значение';
        }
        return '';
    };

    // Валидация срока действия карты
  const validateCardExpiry = (value: string) => {
    if (!value) {
      return 'Обязательное поле';
    }
    
    // Проверка формата MM/YY
    if (!/^\d{2}\/\d{2}$/.test(value)) {
      return 'Неверно введенное значение';
    }
    
    // Проверка срока действия карты
    const [month, year] = value.split('/');
    const expiryDate = new Date(2000 + parseInt(year), parseInt(month) - 1, 1);
    const today = new Date();
    
    if (expiryDate < today) {
      return 'Неверно введенное значение';
    }
    
    return '';
  };
  
    // Проверка CVC
    const validateCVC = (value: string) => {
        if (!value) {
        return 'Обязательное поле';
        }
        if (value.length !== 3) {
        return 'Неверно введенное значение';
        }
        return '';
    };
    
    // Валидация владельца карты
    const validateCardHolder = (value: string) => {
        if (!value) {
        return 'Обязательное поле';
        }
        return '';
    };

    // Валидация по событию input
    useEffect(() => {
        if (cardNumberTouched) {
        setCardNumberError(validateCardNumber(cardNumber));
        }
    }, [cardNumber, cardNumberTouched]);
    
    useEffect(() => {
        if (cardExpiryTouched) {
        setCardExpiryError(validateCardExpiry(cardExpiry));
        }
    }, [cardExpiry, cardExpiryTouched]);
    
    useEffect(() => {
        if (cardCVCTouched) {
        setCardCVCError(validateCVC(cardCVC));
        }
    }, [cardCVC, cardCVCTouched]);

    useEffect(() => {
        if (cardHolderTouched) {
        setCardHolderError(validateCardHolder(cardHolder));
        }
    }, [cardHolder, cardHolderTouched]);
  
    const queryClient = useQueryClient();

    const bookSlotMutation = useMutation({
        mutationFn: async () => {
        const { promise, resolve, reject } = createPromiseManipulator();
        
        toast.promise(promise, {
            loading: 'Обработка платежа...',
            success: 'Слот успешно забронирован!',
            error: 'Ошибка при бронировании слота'
        });
        
        try {
            const paymentData = {
            expertId,
            recordId,
            price,
            comment,
            paymentDetails: {
                cardNumber,
                cardExpiry,
                cardHolder,
                cardCVC
            },
            sendReceipt,
            email: sendReceipt ? email : undefined
            };
            const response = await ClientService.bookExpertSlot(paymentData);
            
            if (response.status === 200) {
            resolve();
            return response.data;
            }
            
            reject();
            throw new Error(`${response.status}: ${response.statusText}`);
        } catch (error) {
            reject();
            throw error;
        }
        },
        onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['clientData'] });
        queryClient.invalidateQueries({ queryKey: ['expertData'] });
        onClose();
        }
    });

    const formatCardNumber = (value: string) => {
        const cleanValue = value.replace(/\s/g, '');
        const groups = [];
        
        for (let i = 0; i < cleanValue.length; i += 4) {
          groups.push(cleanValue.slice(i, i + 4));
        }
        
        return groups.join(' ');
    };
      
    // Проверка по событию input
    const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const input = e.target.value.replace(/[^\d]/g, '');
        if (input.length <= 16) {
          setCardNumber(formatCardNumber(input));
        }
    };
      
    // Проверка по событию  input
    const handleCardExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let input = e.target.value.replace(/[^\d]/g, '');
        
        if (input.length > 4) {
          input = input.slice(0, 4);
        }
        
        if (input.length > 2) {
          input = `${input.slice(0, 2)}/${input.slice(2)}`;
        }
        
        setCardExpiry(input);
    };
      
    // Проверка по событию  input
    const handleCVCChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const input = e.target.value.replace(/[^\d]/g, '');
        if (input.length <= 3) {
          setCardCVC(input);
        }
    };

    const handlePayment = async () => {
        if (!cardNumber || !cardExpiry || !cardHolder || !cardCVC) {
        toast.error('Пожалуйста, заполните все поля платежной информации');
        return;
        }
        
        if (sendReceipt && !email) {
        toast.error('Пожалуйста, укажите email для отправки квитанции');
        return;
        }

        try {
        setIsProcessing(true);
        
        const clientId = clientData?.id;
        
        if (!clientId) {
          router.push('/payment-result/error');
          return;
        }
        
        const bookingData = {
            clientId: clientId,
            expertId: expertId,
            recordId: recordId,
            price: price,
            comment: comment,
            paymentDetails: {
            cardNumber: cardNumber.replace(/\s/g, ''),
            cardExpiry: cardExpiry,
            cardHolder: cardHolder,
            cardCVC: cardCVC,
            },
            sendReceipt: sendReceipt,
            email: email,
        };
        
        const response = await ClientService.bookExpertSlot(bookingData);
        
        if (response.status === 200) {
            router.push('/payment-result/success');
        } else {
            router.push('/payment-result/error');
        }
        } catch (error) {
            router.push('/payment-result/error');
        } finally {
        setIsProcessing(false);
        }
    };  
    
    const handleSubmit = () => {
        setCardNumberTouched(true);
        setCardExpiryTouched(true);
        setCardCVCTouched(true);
        setCardHolderTouched(true);
        
        const numberError = validateCardNumber(cardNumber);
        const expiryError = validateCardExpiry(cardExpiry);
        const cvcError = validateCVC(cardCVC);
        
        setCardNumberError(numberError);
        setCardExpiryError(expiryError);
        setCardCVCError(cvcError);
        
        if (numberError || expiryError || cvcError) {
          return;
        }
        
        handlePayment();
      };
    
    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullScreen={fullScreen}
            maxWidth="sm"
            fullWidth
            sx={{
                '& .MuiDialog-paper': {
                borderRadius: '12px',
                padding: { xs: '16px', sm: '24px' }
                }
            }}
        >
        <DialogTitle sx={{ padding: 0 }}>
            <Typography variant="h6" fontWeight="bold">
            Подтверждение бронирования
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={1}>
            {timeSlot}
            </Typography>
        </DialogTitle>
        <DialogContent sx={{ padding: 0, my: 3 }}>
            <Box mb={3}>
            <TextField
                fullWidth
                label="Комментарий (необязательно)"
                variant="outlined"
                multiline
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                sx={{
                '& .MuiOutlinedInput-root': {
                    borderRadius: '8px'
                },
                mb: 3
                }}
            />
            
            <Typography variant="h6" fontWeight="bold" mb={2}>
                Платежная информация
            </Typography>
            
            <TextField
                label="Номер карты"
                value={cardNumber}
                onChange={handleCardNumberChange}
                onBlur={() => setCardNumberTouched(true)}
                error={!!cardNumberError && cardNumberTouched}
                helperText={cardNumberTouched ? cardNumberError : ''}
                fullWidth
                variant="outlined"
                margin="normal"
                placeholder="0000 0000 0000 0000"
                required
            />
            
            <Box display="flex" gap={2} mb={2}>
                <TextField
                    label="Срок действия"
                    value={cardExpiry}
                    onChange={handleCardExpiryChange}
                    onBlur={() => setCardExpiryTouched(true)}
                    error={!!cardExpiryError && cardExpiryTouched}
                    helperText={cardExpiryTouched ? cardExpiryError : ''}
                    placeholder="MM/YY"
                    variant="outlined"
                    required
                    sx={{ mb: 2, width: '50%' }}
                />
                <TextField
                    label="CVC2/CVV2"
                    value={cardCVC}
                    onChange={handleCVCChange}
                    onBlur={() => setCardCVCTouched(true)}
                    error={!!cardCVCError && cardCVCTouched}
                    helperText={cardCVCTouched ? cardCVCError : ''}
                    type="password"
                    placeholder="000"
                    required
                    sx={{ width: '50%' }}
                />
            </Box>
            
            <TextField
                label="Имя владельца"
                value={cardHolder}
                onChange={(e) => setCardHolder(e.target.value)}
                onBlur={() => setCardHolderTouched(true)}
                error={!!cardHolderError && cardHolderTouched}
                helperText={cardHolderTouched ? cardHolderError : ''}
                fullWidth
                margin="normal"
                placeholder="IVAN IVANOV"
                required
                sx={{ mb: 3 }}
            />
            
            <FormControlLabel
                control={
                <Checkbox 
                    checked={sendReceipt} 
                    onChange={(e) => setSendReceipt(e.target.checked)} 
                />
                }
                label="Отправить квитанцию на Email"
            />
            
            {sendReceipt && (
                <TextField
                fullWidth
                label="E-mail"
                variant="outlined"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                sx={{ mt: 2 }}
                />
            )}
            </Box>
            
            <Typography variant="body2" color="text.secondary">
            После подтверждения с вашего счета будет списана стоимость консультации.
            </Typography>
        </DialogContent>
        <DialogActions sx={{ padding: 0, justifyContent: 'space-between' }}>
            <MuiButton
            onClick={onClose}
            variant="outlined"
            sx={{
                borderRadius: '8px',
                padding: '8px 16px',
                textTransform: 'none'
            }}
            >
            Отмена
            </MuiButton>
            <MuiButton
            onClick={handleSubmit}
            variant="contained"
            disabled={bookSlotMutation.isPending}
            sx={{
                borderRadius: '8px',
                padding: '8px 24px',
                textTransform: 'none',
                backgroundColor: '#6D974C',
                '&:hover': {
                backgroundColor: '#5a8040'
                }
            }}
            >
            {`Оплатить ${price.toFixed(2)} рублей`}
            </MuiButton>
        </DialogActions>
        </Dialog>
    );
};

export default BookingModal;
