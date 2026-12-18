import { useState } from 'react'
import content from '../content.js'

const STORAGE_KEY = 'fanta-waitlist-emails'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readStoredEmails() {
  try {
    if (typeof window === 'undefined') return { emails: [], failed: false }

    const stored = window.localStorage.getItem(STORAGE_KEY)
    const parsed = stored ? JSON.parse(stored) : []

    if (!Array.isArray(parsed)) return { emails: [], failed: true }

    const emails = parsed.reduce((registered, value) => {
      if (typeof value !== 'string') return registered

      const email = value.trim()
      const alreadyExists = registered.some(
        (registeredEmail) => registeredEmail.toLowerCase() === email.toLowerCase(),
      )

      if (email && !alreadyExists) registered.push(email)
      return registered
    }, [])

    return { emails, failed: false }
  } catch {
    return { emails: [], failed: true }
  }
}

function Waitlist() {
  const [email, setEmail] = useState('')
  const [storedRegistration] = useState(readStoredEmails)
  const [emails, setEmails] = useState(storedRegistration.emails)
  const [feedback, setFeedback] = useState(
    storedRegistration.failed
      ? { type: 'error', message: content.waitlist.readError }
      : null,
  )

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedEmail = email.trim()

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setFeedback({ type: 'error', message: content.waitlist.error })
      return
    }

    const alreadyExists = emails.some(
      (registeredEmail) => registeredEmail.toLowerCase() === trimmedEmail.toLowerCase(),
    )

    if (alreadyExists) {
      setFeedback({ type: 'error', message: content.waitlist.exists })
      return
    }

    const updatedEmails = [...emails, trimmedEmail]

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEmails))
    } catch {
      setFeedback({ type: 'error', message: content.waitlist.storageError })
      return
    }

    setEmails(updatedEmails)
    setEmail('')
    setFeedback({ type: 'success', message: content.waitlist.done })
  }

  return (
    <section className="waitlist-section" id="waitlist">
      <div className="waitlist-decoration decoration-one" />
      <div className="waitlist-decoration decoration-two" />
      <div className="waitlist-content page-container">
        <p className="eyebrow">{content.waitlist.eyebrow}</p>
        <h2>{content.waitlist.title}</h2>
        <p className="waitlist-description">{content.waitlist.description}</p>
        <label className="waitlist-label" htmlFor="waitlist-email">
          {content.waitlist.emailLabel}
        </label>
        <form className="waitlist-form" noValidate onSubmit={handleSubmit}>
          <input
            id="waitlist-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={content.waitlist.emailPlaceholder}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setFeedback(null)
            }}
            aria-invalid={feedback?.type === 'error'}
            aria-describedby={feedback ? 'waitlist-feedback' : undefined}
          />
          <button type="submit">{content.waitlist.submit}</button>
        </form>
        {feedback && (
          <p
            className={`waitlist-feedback ${feedback.type}`}
            id="waitlist-feedback"
            role={feedback.type === 'error' ? 'alert' : 'status'}
          >
            {feedback.message}
          </p>
        )}
        <p className="waitlist-count">{content.waitlist.count(emails.length)}</p>
      </div>
    </section>
  )
}

export default Waitlist
