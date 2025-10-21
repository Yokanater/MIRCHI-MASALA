import { redirect } from 'next/navigation'

export default function BrochurePage() {
  // Redirect to the PDF in the public folder
  redirect('/intrallect.pdf')
}
