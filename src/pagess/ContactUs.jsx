import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
const ContactUs = () => {
  return (
    <>
    <Navbar/>
    <div className="container my-5">
      <div className="text-center mb-4">
        <h1 className="display-5 fw-bold">Contact Us</h1>
        <p className="lead">We’d love to hear from you!</p>
      </div>

      <div className="row">
        {/* Contact Form */}
        <div className="col-md-6 mb-4">
          <form>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Name</label>
              <input type="text" className="form-control" id="name" placeholder="Enter your name" required />
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <input type="email" className="form-control" id="email" placeholder="Enter your email" required />
            </div>

            <div className="mb-3">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea className="form-control" id="message" rows="4" placeholder="Your message here..." required></textarea>
            </div>

            <button type="submit" className="btn btn-primary w-100">Send Message</button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="col-md-6">
          <div className='justify-content-center'>
          <h4>Our Address</h4>
          <p>Flavero <br />123 Flavor Street<br />Mumbai, Maharashtra 400001</p>

          <h5 className="mt-4">Phone</h5>
          <p>📞 +91 98765 43210</p>

          <h5>Email</h5>
          <p>📧 support@uspizza.in</p>

          <h5>Working Hours</h5>
          <p>🕒 Monday - Sunday: 11:00 AM to 11:00 PM</p>
          </div>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
};

export default ContactUs;
