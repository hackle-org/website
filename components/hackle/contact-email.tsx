import { CopyEmailButton } from './copy-email-button'

const email = 'hackle.contacto@gmail.com'

export function ContactEmail({ copyable = false }: { copyable?: boolean }) {
  const address = (
    <a className="break-all underline underline-offset-4 hover:text-amarillo focus-visible:outline-amarillo" href={`mailto:${email}`}>
      {email}
    </a>
  )

  if (!copyable) return address

  return (
    <span className="inline-flex items-center gap-1.5">
      {address}
      <CopyEmailButton email={email} />
    </span>
  )
}
