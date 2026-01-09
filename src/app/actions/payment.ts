'use server';

import { CartItem } from "@/types";

// Tambahkan Interface untuk data pembeli
interface CustomerData {
  name: string;
  phone: string;
  address: string;
}

// Update fungsi menerima parameter customer
export async function createTransaction(items: CartItem[], totalInput: number, customer: CustomerData) {
  const url = process.env.MIDTRANS_IS_PRODUCTION === 'true' 
    ? 'https://app.midtrans.com/snap/v1/transactions' 
    : 'https://app.sandbox.midtrans.com/snap/v1/transactions';

  const serverKey = process.env.MIDTRANS_SERVER_KEY;
  const encodedKey = Buffer.from(serverKey + ":").toString("base64");
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  // Hitung ulang total di server (Keamanan)
  const calculatedTotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const orderId = `SOSIS-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  const payload = {
    transaction_details: {
      order_id: orderId,
      gross_amount: calculatedTotal,
    },
    item_details: items.map((item) => ({
      id: item.id,
      price: item.price,
      quantity: item.quantity,
      name: item.name.substring(0, 50),
    })),
    // MASUKKAN DATA ASLI DARI FORM
    customer_details: {
      first_name: customer.name, // Nama Pembeli
      phone: customer.phone,     // No WA/HP Pembeli
      email: "guest@sosissolo.com", // Email dummy (karena user mgkn tidak input email)
      billing_address: {
        first_name: customer.name,
        phone: customer.phone,
        address: customer.address // Alamat Pengiriman
      },
      shipping_address: {
        first_name: customer.name,
        phone: customer.phone,
        address: customer.address
      }
    },
    credit_card: { secure: true },
    callbacks: {
      finish: `${baseUrl}/?status=success`,
      error: `${baseUrl}/?status=error`,
      pending: `${baseUrl}/?status=pending`
    }
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Basic ${encodedKey}`,
        "X-Override-Notification": `${baseUrl}/api/midtrans/notification`
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error_messages?.[0] || "Payment Error");

    return { token: data.token };
  } catch (error) {
    console.error("Midtrans Error:", error);
    return { error: "Gagal memproses pembayaran." };
  }
}