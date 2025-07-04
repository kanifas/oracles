import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(request: Request) {
  try {
    const { transactionId } = await request.json();

    // 1. Верификация через API MONETA.RU
    const monetaResponse = await axios.get(
      `https://demo.moneta.ru/api/transactions/${transactionId}`,
      {
        headers: {
          'Authorization': `Bearer ${process.env.MONETA_API_KEY}`
        }
      }
    );

    // 2. Проверяем статус
    const isSuccess = monetaResponse.data.status === 'SUCCESS';

    return NextResponse.json({ success: isSuccess });

  } catch (error) {
    console.error('Payment verification failed:', error);
    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}