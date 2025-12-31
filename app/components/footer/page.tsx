import React from 'react'

function Footer() {
  return (
    <footer className="bg-dark text-white py-4">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h5>School Website</h5>
            <p>
              Welcome to our school website. We are committed to providing quality education
              and a supportive learning environment for all students.
            </p>
          </div>
          <div className="col-md-6">
            <h5>Contact Us</h5>
            <p>Email: aryansrivastav2121@gmail.com</p>
            <p>Phone: +91 7991915131</p>
          </div>
        </div>
        <hr className="bg-white" />
        <div className="row">
          <div className="col-12 text-center">
            <p className="mb-0">Copyright © {new Date().getFullYear()} Aryan Srivastav</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer