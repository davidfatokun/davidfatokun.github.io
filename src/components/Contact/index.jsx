import { useState } from 'react'
import { FiSend } from 'react-icons/fi'
import { BouncyHeading } from '../AnimatedText'
import './index.css'

export default function Contact() {
  const [empty, setEmpty] = useState(false)
  const id = import.meta.env.FORMSUBMIT_ID
  const action = id ? 'https://formsubmit.co/' + id : undefined

  // Leave valid submissions to the browser so FormSubmit can present reCAPTCHA.
  function submit(event) {
    const form = event.currentTarget
    const fields = new FormData(form)
    if (!action || fields.get('_honey')) {
      event.preventDefault()
      return
    }
    if (['name', 'subject', 'message'].some((key) => !fields.get(key).trim())) {
      event.preventDefault()
      setEmpty(true)
      return
    }
    form.elements.namedItem('_subject').value = 'Portfolio | ' + fields.get('subject').trim()
  }

  return (
    <section className="wrap inner-page contact">
      <title>Contact David Fatokun</title>
      <meta
        name="description"
        content="Send David Fatokun a message about a question, or a collaboration."
      />
      <div>
        <p className="eyebrow">Contact</p>
        <BouncyHeading>Contact Me.</BouncyHeading>
        <p className="description">
          {action
            ? 'Have a question in mind about my work? Send me a message using the form.'
            : 'The contact form is temporarily unavailable. Please try again later.'}
        </p>
      </div>
      <form action={action} method="post" onSubmit={submit} onChange={() => setEmpty(false)}>
        <fieldset disabled={!action}>
          <input type="hidden" name="_captcha" value="true" />
          <input type="hidden" name="_subject" defaultValue="Portfolio message" />
          <label>
            Name
            <input name="name" autoComplete="name" required maxLength={100} />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required maxLength={254} />
          </label>
          <label>
            Subject
            <input name="subject" required maxLength={150} />
          </label>
          <label>
            Message
            <textarea name="message" required rows={5} maxLength={5000} />
          </label>
          <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />
          <button type="submit" className="button primary">
            Send message <FiSend aria-hidden="true" />
          </button>
        </fieldset>
        <div role="status">
          {empty && <p>Please fill in each field with more than just spaces.</p>}
        </div>
      </form>
    </section>
  )
}
