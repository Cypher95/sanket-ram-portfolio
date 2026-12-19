import { useState } from 'react'
import { LoaderCircle, Send } from 'lucide-react'
import { contactData } from '../data/contact.js'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const initialValues = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
}

function validate(values) {
  const errors = {}

  if (!values.fullName.trim()) errors.fullName = 'Please enter your full name.'
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.subject.trim()) errors.subject = 'Please enter a subject.'
  if (!values.message.trim()) {
    errors.message = 'Please enter a message.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please enter at least 10 characters.'
  }

  return errors
}

function ContactForm() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    if (status) setStatus(null)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validate(values)

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatus({
        type: 'error',
        message: 'Please correct the highlighted fields.',
      })
      return
    }

    setIsSubmitting(true)
    setStatus(null)

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    const emailjsConfigured = Boolean(serviceId && templateId && publicKey)

    if (!emailjsConfigured) {
      const mailtoSubject = encodeURIComponent(values.subject.trim())
      const mailtoBody = encodeURIComponent(
        `Name: ${values.fullName.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
      )
      setStatus({
        type: 'info',
        message: 'EmailJS is not configured. Opening your email app with the message ready.',
      })
      window.setTimeout(() => {
        window.location.href = `mailto:${contactData.email}?subject=${mailtoSubject}&body=${mailtoBody}`
        setIsSubmitting(false)
      }, 350)
      return
    }

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            from_name: values.fullName.trim(),
            from_email: values.email.trim(),
            reply_to: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          },
        }),
      })

      if (!response.ok) throw new Error('EmailJS rejected the request.')

      setStatus({
        type: 'success',
        message: 'Your message was sent successfully.',
      })
      setValues(initialValues)
      setErrors({})
    } catch (error) {
      setStatus({
        type: 'error',
        message:
          error instanceof Error
            ? 'The message could not be sent. Please use the Email Me button instead.'
            : 'The message could not be sent. Please use the Email Me button instead.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form-row">
        <div className="contact-form-field">
          <label htmlFor="full-name">Full Name</label>
          <input
            id="full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={handleChange}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'full-name-error' : undefined}
            required
          />
          {errors.fullName && (
            <span className="contact-field-error" id="full-name-error">
              {errors.fullName}
            </span>
          )}
        </div>

        <div className="contact-form-field">
          <label htmlFor="email-address">Email Address</label>
          <input
            id="email-address"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            required
          />
          {errors.email && (
            <span className="contact-field-error" id="email-error">
              {errors.email}
            </span>
          )}
        </div>
      </div>

      <div className="contact-form-field">
        <label htmlFor="subject">Subject</label>
        <input
          id="subject"
          name="subject"
          type="text"
          value={values.subject}
          onChange={handleChange}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'subject-error' : undefined}
          required
        />
        {errors.subject && (
          <span className="contact-field-error" id="subject-error">
            {errors.subject}
          </span>
        )}
      </div>

      <div className="contact-form-field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="6"
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          required
        />
        {errors.message && (
          <span className="contact-field-error" id="message-error">
            {errors.message}
          </span>
        )}
      </div>

      <div className="contact-form-footer">
        <p>
          EmailJS is optional. Without credentials, the form opens your email app.
        </p>
        <button className="button button-primary contact-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <LoaderCircle size={16} className="contact-spinner" aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              Send Message
              <Send size={16} aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      <div
        className={`contact-form-status${status ? ` is-${status.type}` : ''}`}
        role="status"
        aria-live="polite"
      >
        {status?.message}
      </div>
    </form>
  )
}

export default ContactForm
