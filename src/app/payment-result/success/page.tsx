'use client'

import { Container, Typography, Box, Paper } from '@mui/material';
import { CheckCircleOutline } from '@mui/icons-material';
import { green } from '@mui/material/colors';
import { Button } from '@/shared/ui';
import { useRouter } from 'next/navigation';
// import { log } from 'console';

export default function PaymentSuccessPage() {
  const router = useRouter();
  const handleProfileRedirect = () => {
    debugger
  console.log('Redirecting to profile...');
  try {
    router.push('/profile');
    console.log('Navigation initiated');
  } catch (error) {
    console.error('Navigation failed:', error);
    window.location.href = '/profile';
  }
}
  return (
    <Container maxWidth="sm" sx={{ mt: 8, mb: 8 }}>
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
          <CheckCircleOutline sx={{ fontSize: 64, color: green[500] }} />
          
          <Typography variant="h4" component="h1" gutterBottom>
            Платёж выполнен успешно
          </Typography>
          
          <Typography variant="body1" color="text.secondary">
            Ваш платеж был успешно обработан. Спасибо за использование нашего сервиса! test
          </Typography>
          <div onClick={() => {handleProfileRedirect()}}> test</div>
          <Button 
            onClick={() => {
              console.log('Button clicked!');
              handleProfileRedirect();
            }}
            style={{ marginTop: '16px' }}
          >
            Вернуться в профиль
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}