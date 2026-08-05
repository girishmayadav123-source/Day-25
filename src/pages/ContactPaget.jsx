import { useState } from 'react'
import './ContactPage.css'

function ContactPage() {
  const [sent, setSent] = useState(false)
  const submit = (event) => { event.preventDefault(); setSent(true) }
  return <div className="contact-page">
    <section className="contact-intro"><p className="eyebrow">WE'RE HERE TO HELP</p><h1>Let's start a<br /><em>conversation.</em></h1><p>Whether you're ready to move or simply curious about the market, we'd love to hear what’s on your mind.</p></section>
    <section className="contact-main"><form className="inquiry-form" onSubmit={submit}><div className="form-heading"><p className="eyebrow">SEND AN INQUIRY</p><h2>How can we help?</h2></div><div className="form-grid"><label>First name<input required placeholder="Your first name" /></label><label>Last name<input required placeholder="Your last name" /></label><label className="full">Email address<input required type="email" placeholder="you@example.com" /></label><label className="full">I'm interested in<select defaultValue=""><option value="" disabled>Select an option</option><option>Buying a home</option><option>Selling a home</option><option>Speaking to an agent</option></select></label><label className="full">Your message<textarea rows="4" placeholder="Tell us a little about what you're looking for..." /></label></div><button className="submit-button" type="submit">{sent ? 'Thanks — we’ll be in touch!' : <>Send inquiry <span>→</span></>}</button></form>
      <aside className="contact-details"><p className="eyebrow">VISIT OR REACH OUT</p><div><h3>Our office</h3><p>Cws One<br />Kondapur, Hyderabad 500049</p><a href="https://maps.google.com" target="_blank" rel="noreferrer">Get directions ↗</a></div><div><h3>Contact</h3><p><a>+91 98765 43210</a><br /><a href="mailto:hello@smartlogix.com">hello@smartlogix.com</a></p></div><div><h3>Hours</h3><p>Monday – Friday: 9am – 6pm<br />Saturday: 10am – 4pm</p></div></aside>
    </section>
    <section className="map-section"><div className="map-art"><div className="road road-one"></div><div className="road road-two"></div><div className="map-pin">●</div><span>Kondapur</span><span className="map-water">Hitech-city</span></div><div className="map-copy"><p className="eyebrow">COME SAY HELLO</p><h2>Rooted in the<br />neighborhood.</h2><p>Drop by for a coffee and a chat. We’re right around the corner.</p></div></section>
  </div>
}
export default ContactPage