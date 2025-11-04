import React from 'react';

const Contact = () => {
    return (
        <div>
             <main className="contact-page">
      <section className="contact-card">
        <h2>Contact Us</h2>
        <p>
          Have a question, suggestion, or want to share a movie? Send us a message!
        </p>

        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <label>
            Name
            <input type="text" name="name" placeholder="Your name" />
          </label>

          <label>
            Email
            <input type="email" name="email" placeholder="you@example.com" />
          </label>

          <label>
            Message
            <textarea name="message" rows="5" placeholder="Tell us about a movie..." />
          </label>

          <div className="contact-actions">
            <button className="btn-secondary" type="reset">Reset</button>
            <button className="btn-primary" type="submit">Send Message</button>
          </div>

          
        </form>
      </section>

      <section className="contact-side">
        <div className="contact-info">
          <h3>Other ways to reach us</h3>
          <p>Email: <a href="mailto:hello@barbiemovies.example">hello@barbiemovies.example</a></p>
          <p>Instagram: <a href="https://instagram.com/">@barbiemovies</a></p>
          <p>Address: Dreamhouse Lane, Pink City</p>
        </div>
      </section>
    </main>
        </div>
    );
}

export default Contact;
