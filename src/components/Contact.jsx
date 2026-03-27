import { useState } from 'react'
import { surgeon } from '../data/content'
import s from './Contact.module.css'

export default function Contact({ entered }) {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', interest: '', message: '' })
  const change = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const submit = (e) => { e.preventDefault(); setSent(true) }

  return (
    <section id="contact" className={s.scene}>

      {/* Left — warm image panel with contact info overlay */}
      <div className={`${s.imgPanel} ${entered ? s.entered : ''}`}>
        <div className={s.imgFill} />
        <div className={s.imgOverlay} />
        <div className={s.imgInfo}>
          <p className={s.imgLabel}>Get in touch</p>
          <h2 className={s.imgTitle}>Begin your<br /><em>consultation</em></h2>
          <p className={s.imgBody}>
            Every journey starts with a conversation. Reach out for a confidential, no-obligation consultation.
          </p>
          <div className={s.details}>
            <div className={s.detail}>
              <span className={s.detailLabel}>Location</span>
              <span className={s.detailValue}>{surgeon.location}</span>
            </div>
            <div className={s.detail}>
              <span className={s.detailLabel}>Email</span>
              <a href={`mailto:${surgeon.email}`} className={`${s.detailValue} ${s.link}`} data-cursor="hover">
                {surgeon.email}
              </a>
            </div>
            <div className={s.detail}>
              <span className={s.detailLabel}>Response</span>
              <span className={s.detailValue}>Within 24 hours</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right — form */}
      <div className={`${s.formPanel} ${entered ? s.entered : ''}`}>
        {sent ? (
          <div className={s.thanks}>
            <div className={s.checkWrap}>
              <svg viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="23" stroke="var(--terra)" strokeWidth="1"/>
                <path d="M14 24l8 8 12-15" stroke="var(--terra)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className={s.thanksTitle}>Message received.</h3>
            <p className={s.thanksBody}>Dr. Duci's team will be in touch within 24 hours.</p>
          </div>
        ) : (
          <form className={s.form} onSubmit={submit}>
            <p className={s.formTitle}>Send a message</p>

            <div className={s.row2}>
              <Field label="Your name" name="name" type="text" placeholder="Full name" value={form.name} onChange={change} />
              <Field label="Email" name="email" type="email" placeholder="your@email.com" value={form.email} onChange={change} />
            </div>

            <div className={s.fieldWrap}>
              <label>Area of interest</label>
              <select name="interest" value={form.interest} onChange={change}>
                <option value="" disabled>Select a procedure area</option>
                {['Facial Aesthetics','Body Contouring','Breast Surgery','Reconstructive Surgery','Hand Surgery','Non-Surgical','General Enquiry'].map(o => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>

            <Field label="Message" name="message" type="textarea" rows={5} placeholder="Tell us about your goals..." value={form.message} onChange={change} />

            <button type="submit" className={s.submitBtn} data-cursor="hover">
              <span>Send message</span>
              <svg width="18" height="8" viewBox="0 0 18 8" fill="none">
                <path d="M0 4h16M12 1l4 3-4 3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <p className={s.privacy}>All consultations are strictly confidential.</p>
          </form>
        )}
      </div>

    </section>
  )
}

function Field({ label, name, type, placeholder, value, onChange, rows }) {
  return (
    <div className={s.fieldWrap}>
      <label>{label}</label>
      {type === 'textarea'
        ? <textarea name={name} rows={rows} placeholder={placeholder} value={value} onChange={onChange} required />
        : <input type={type} name={name} placeholder={placeholder} value={value} onChange={onChange} required />
      }
    </div>
  )
}
