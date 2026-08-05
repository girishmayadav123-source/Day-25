function Contact() {
  return (
    <section className="contact">
      <h1>Contact Us</h1>
      <p>We'd love to hear from you. Get in touch with our team.</p>

      <form className="contact-form">
        <input type="text" placeholder="Enter Your Name" />
        <input type="email" placeholder="Enter Your Email" />
        <input type="tel" placeholder="Enter Your Phone Number" />
        <textarea
          placeholder="Enter Your Message"
          rows="5"
        ></textarea>

        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}

export default Contact;