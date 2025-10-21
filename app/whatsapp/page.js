import { redirect } from 'next/navigation'

export default function WhatsappPage() {
  // Redirect to WhatsApp Web. Using generic wa.me root which opens WhatsApp.
  redirect('https://wa.me/')
}
