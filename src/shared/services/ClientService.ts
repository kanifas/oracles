import { AxiosResponse } from 'axios'
import { $api } from '../api'
import { IClient, IClientBook } from '../types'

export class ClientService {
   private static pendingPaymentData: {
    amount: number;
    clientId: string | number;
    timestamp: number;
  } | null = null;

  // Метод для сохранения данных о платеже
  private static STORAGE_KEY = 'pending_payment';

  static setPendingPayment(amount: number, clientId: string | number): void {
    const data = { amount, clientId, timestamp: Date.now() };
    // Дублируем данные в sessionStorage
    sessionStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    this.pendingPaymentData = data;
  }

  static getPendingPayment() {
    debugger
    // Пробуем получить из памяти
    if (this.pendingPaymentData) return this.pendingPaymentData;

    // Если в памяти нет - пробуем из sessionStorage
    const stored = sessionStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      try {
        this.pendingPaymentData = JSON.parse(stored);
        return this.pendingPaymentData;
      } catch {
        this.clearPendingPayment();
      }
    }
    return null;
  }

  static clearPendingPayment(): void {
    sessionStorage.removeItem(this.STORAGE_KEY);
    this.pendingPaymentData = null;
  }

  static async getClient(): Promise<AxiosResponse<IClient>>{
    return $api.get('/clients')
  }

  static async getBooks(): Promise<AxiosResponse<IClientBook[]>>{
    return $api.get('/clients/books')
  }

  static async cancelBook(id: IClientBook['id'], message: string = ''): Promise<AxiosResponse<IClientBook[]>>{
    return $api.post(`/clients/cancelBook/${id}`, { message })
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
      { responseType: 'blob' }
    )
  }

  static async book(body: {
    expertId: number
    scheduleRecordId: number
    start: string
    fin: string
    clientMessage: string
    sessionType: string
  }): Promise<AxiosResponse>{
    return $api.post('/clients/book', body)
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

  // static async updateClientBalance(
  //   clientId: string | number,
  //   newBalance: number,
  //   currentClientData: IClient
  // ): Promise<AxiosResponse<IClient>> {
  //   const updatedClient = {
  //     ...currentClientData,
  //     balance: newBalance
  //   };

  //   return $api.patch(`/api/adm/clients/${clientId}`, updatedClient);
  // }
  static async updateClientBalance(
    clientId: string | number,
    newBalance: number,
    currentClientData: IClient
  ): Promise<AxiosResponse<IClient>> {
    const updatedClient = {
      ...currentClientData,
      balance: newBalance
    };

    return $api.patch(`/adm/clients/${clientId}`, updatedClient);
  }
}