import { AxiosResponse } from 'axios'
import { $api } from '../api'
import { IClient } from '../types'

export class ClientService {
  static async getClient(): Promise<AxiosResponse<IClient>>{
    return $api.get('/clients')
  }

  static async logout(): Promise<AxiosResponse>{
    return $api.get('/logout')
  }

  static async saveClient(body: Partial<IClient>): Promise<AxiosResponse>{
    return $api.post('/clients', body)
  }

  static async saveAvatar(formData: FormData): Promise<AxiosResponse>{
    return $api.post(
      '/clients/avatar',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }
    )
  }

  static async getAvatar(): Promise<AxiosResponse>{
    return $api.get('/clients/avatar',
      { responseType: 'blob' }// replace this with 'arraybuffer' and response.data will be a buffer)
    ) 
  }

  static async bookExpertSlot(data: {
    expertId: string;
    recordId: string | number;
    price: number;
    comment?: string;
    paymentDetails: {
      cardNumber: string;
      cardExpiry: string;
      cardHolder: string;
      cardCVC: string;
    };
    sendReceipt?: boolean;
    email?: string;
  }): Promise<AxiosResponse> {
  if (!data.recordId) {
    throw new Error('Invalid booking data');
  }
    return $api.post('/client/book-slot', data);
  }

  static async generatePaymentLink(amount: number): Promise<AxiosResponse<{ link: string }>> {
    return $api.post('/clients/generatePaymentLink', { amount })
  }
}