"use client"
import React from 'react';

export default function LocationPage() {
  return (
    <>
      {/* Header Section */}
      <div className="container-fluid text-white text-center py-5" style={{ backgroundColor: "darkblue" }}>
        <h1 className="fw-bold display-4">Contact & Location</h1>
        <p className="lead">We'd Love to Hear From You</p>
      </div>

      {/* Content Section */}
      <div className="container my-5">
        <div className="row g-5">

          {/* Contact Info */}
          <div className="col-md-6">
            <h2 className="fw-bold mb-4" style={{ color: "darkblue" }}>Get In Touch</h2>
            <p className="text-muted mb-4">
              Have questions or need more information? Feel free to reach out to us through any of the following channels.
            </p>

            <div className="mb-4">
              <div className="d-flex align-items-center mb-2">
                <i className="bi bi-geo-alt-fill me-3" style={{ fontSize: "1.5rem", color: "darkblue" }}></i>
                <h5 className="fw-bold mb-0">Address</h5>
              </div>
              <p className="text-muted ms-5">
                Earls Hall Primary School,<br />
                Carlton Avenue, Westcliff-on-Sea,<br />
                Essex, SS0 0QN
              </p>
            </div>

            <div className="mb-4">
              <div className="d-flex align-items-center mb-2">
                <i className="bi bi-telephone-fill me-3" style={{ fontSize: "1.5rem", color: "darkblue" }}></i>
                <h5 className="fw-bold mb-0">Phone</h5>
              </div>
              <p className="text-muted ms-5">+91 79191915131</p>
            </div>

            <div className="mb-4">
              <div className="d-flex align-items-center mb-2">
                <i className="bi bi-envelope-fill me-3" style={{ fontSize: "1.5rem", color: "darkblue" }}></i>
                <h5 className="fw-bold mb-0">Email</h5>
              </div>
              <p className="text-muted ms-5">aryansrivastav2121@gmail.com</p>
            </div>
          </div>

          {/* Map Section */}
          <div className="col-md-6">
            <div className="h-100 shadow-lg rounded overflow-hidden border">
               {/* Google Map Embed */}
               <iframe
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.284968252345!2d82.9866!3d25.2677!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDE2JzAzLjciTiA4MsKwNTknMTEuOCJF!5e0!3m2!1sen!2sin!4v1631234567890!5m2!1sen!2sin"
                 width="100%"
                 height="100%"
                 style={{ border: 0, minHeight: "400px" }}
                 allowFullScreen={true}
                 loading="lazy"
                 title="School Location"
               ></iframe>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}