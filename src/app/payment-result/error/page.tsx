'use client'

import { Container, Typography, Box, Paper } from '@mui/material';
import { ErrorOutline } from '@mui/icons-material';
import { red } from '@mui/material/colors';
import { Button } from '@/shared/ui';
import { useRouter } from 'next/navigation';

export default function PaymentErrorPage() {
  const router = useRouter();
  
  return (
    <Container maxWidth="sm" sx={{ mt: 8, mb: 8 }}>
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
          <ErrorOutline sx={{ fontSize: 64, color: red[500] }} />
          
          <Typography variant="h4" component="h1" gutterBottom>
            Платёж не выполнен
          </Typography>
          
          <Typography variant="body1" color="text.secondary">
            К сожалению, при обработке платежа произошла ошибка. Пожалуйста, попробуйте еще раз или свяжитесь с нашей службой поддержки.
          </Typography>
          
          <Button 
            onClick={() => router.push('/profile')}
            style={{ marginTop: '16px' }}
          >
            Вернуться в профиль
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}