import React from 'react'
import "../Nav Sections/cont.css"
export default function Cont() {
  return (
    <div>
      

       <div className="bg-light">
      {/* Header Section */}
      <section className="bg-head" >
        <div className="container">
          <h1 className="display-5 fw-bold mb-3">Contact Us</h1>
          <p className="lead mx-auto w-75">
            Get in touch with our real estate experts — we're here to help you find your dream property.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="container py-5">
        <div className="row g-5">
          {/* Contact Form */}
          <div className="col-md-6">
            <div className="card-1 shadow border-0">
              <div className="card-body p-4">
                <h3 className="card-title">Send Us a Message</h3>
                <form>
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Message</label>
                    <textarea
                      rows="4"
                      className="form-control"
                      placeholder="Write your message..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100 fw-semibold"
                    style={{marginTop:"20px"}}
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>

        
          <div className="col-md-6">
            <h3 className="text- ">Get in Touch</h3>
            <p className="text-muted mb-4">
              We'd love to hear from you! Whether you're buying, selling, or renting, our agents are ready to assist you.
            </p>

            <ul className="list-unstyled text-muted mb-4">
              <li className="mb-2">
                <strong> Address:</strong> 12 Real Estate Ave, East Legon, Accra
              </li>
              <li className="mb-2">
                <strong> Phone:</strong> +233 24 123 4567
              </li>
              <li className="mb-2">
                <strong> Email:</strong> info@dreamhomes.com
              </li>
              <li className="mb-2">
                <strong> Hours:</strong> Mon-Sat, 9:00 AM - 6:00 PM
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
    </div>
  )
}
