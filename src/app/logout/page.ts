'use client'

import { redirect } from 'next/navigation';
import { removeRole } from '@/shared/utils';
import { AuthService } from '@/shared/services/AuthService';
import { useEffect } from 'react';

const LogoutPage = () => {
  useEffect(() => {
    const logout = async () => {
      try {
        await AuthService.logout();
      } finally {
        removeRole();
        redirect('/');
      }
    }

    logout();
  }, []);

  return null;
}


export default LogoutPage