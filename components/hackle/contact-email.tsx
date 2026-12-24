const email = 'hackle.contacto@gmail.com'

export function ContactEmail() {
  return (
    <a className="break-all underline underline-offset-4 hover:text-amarillo focus-visible:outline-amarillo" href={`mailto:${email}`}>
      {email}
    </a>
  )
}
