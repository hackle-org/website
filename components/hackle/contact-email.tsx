import { CopyEmailButton } from './copy-email-button'

export const email = 'hackle.contacto@gmail.com'

export function ContactEmail() {
  return <CopyEmailButton email={email} />
}
