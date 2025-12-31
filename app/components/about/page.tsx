"use client"
import React from 'react';

export default function AboutPage() {
  return (
    <>
      {/* Header Section */}
      <div className="container-fluid text-white text-center py-5" style={{ backgroundColor: "darkblue" }}>
        <h1 className="fw-bold display-4">About Us</h1>
        <p className="lead">Dedicated to Excellence in Education</p>
      </div>

      {/* Main Content Section */}
      <div className="container my-5">
        <div className="row align-items-center">
          <div className="col-md-6 mb-4 mb-md-0">
            {/* Using an image that exists in your project based on home page */}
            <img
              src="/images/schoolname.jpg"
              alt="School Building"
              className="img-fluid rounded shadow-lg"
              style={{ width: "100%", objectFit: "cover", minHeight: "300px" }}
            />
          </div>
          <div className="col-md-6">
            <h2 className="fw-bold mb-3" style={{ color: "darkblue" }}>Who We Are</h2>
            <p className="text-muted">
              Welcome to <strong>Earls Hall Primary School</strong>. We are a vibrant learning community committed to providing the best possible education for every child. Our school is a place where students are encouraged to be curious, creative, and confident.
            </p>
            <p className="text-muted">
              With a rich history of academic excellence and a focus on holistic development, we strive to nurture the potential within every student. Our dedicated team of educators works tirelessly to create a supportive and inclusive environment.
            </p>
          </div>
        </div>
      </div>

      {/* Mission and Vision Section */}
      <div className="py-5" style={{ backgroundColor: "#f8f9fa" }}>
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-5">
                  <div className="mb-3">
                    <i className="bi bi-bullseye" style={{ fontSize: "3rem", color: "darkblue" }}></i>
                  </div>
                  <h3 className="card-title fw-bold">Our Mission</h3>
                  <p className="card-text text-muted mt-3">
                    To empower our students to achieve their full potential through a challenging and supportive curriculum, fostering a love for learning and a sense of responsibility towards the community.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-5">
                  <div className="mb-3">
                    <i className="bi bi-lightbulb" style={{ fontSize: "3rem", color: "darkblue" }}></i>
                  </div>
                  <h3 className="card-title fw-bold">Our Vision</h3>
                  <p className="card-text text-muted mt-3">
                    To be a leading educational institution that inspires innovation, integrity, and leadership, preparing students to thrive in a dynamic global society.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values Section */}
      <div className="container my-5 text-center">
        <h2 className="fw-bold mb-5" style={{ color: "darkblue" }}>Our Core Values</h2>
        <div className="row">
          <div className="col-md-3 mb-4">
            <div className="p-3 border rounded shadow-sm h-100">
              <i className="bi bi-star-fill text-warning mb-3 d-block" style={{ fontSize: "2rem" }}></i>
              <h5 className="fw-bold">Excellence</h5>
              <p className="small text-muted">We strive for the highest quality in teaching and learning.</p>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="p-3 border rounded shadow-sm h-100">
              <i className="bi bi-heart-fill text-danger mb-3 d-block" style={{ fontSize: "2rem" }}></i>
              <h5 className="fw-bold">Respect</h5>
              <p className="small text-muted">We treat everyone with dignity and kindness.</p>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="p-3 border rounded shadow-sm h-100">
              <i className="bi bi-shield-lock-fill text-primary mb-3 d-block" style={{ fontSize: "2rem" }}></i>
              <h5 className="fw-bold">Integrity</h5>
              <p className="small text-muted">We act with honesty and transparency in all we do.</p>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="p-3 border rounded shadow-sm h-100">
              <i className="bi bi-people-fill text-success mb-3 d-block" style={{ fontSize: "2rem" }}></i>
              <h5 className="fw-bold">Community</h5>
              <p className="small text-muted">We build strong partnerships with families and society.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}