import { redirect } from 'next/navigation'

export default function WhatsappPage() {
  // Redirect to WhatsApp Web. Using generic wa.me root which opens WhatsApp.
  redirect('https://chat.whatsapp.com/EwK1Vv6kq9yL2HyxHL5JOq')
}
