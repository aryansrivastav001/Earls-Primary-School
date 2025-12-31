"use client"
import { useState } from "react";
import { Navbar, Offcanvas, Container } from "react-bootstrap";
import Link from "next/link";

export default function Header() {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const handleLinkClick = () => {
    setShow(false); // Close offcanvas when any link is clicked
  };

  return (
    <>
      <div className=" text-white py-2 px-3"style={{backgroundColor:"darkblue"}}>
        <Container fluid className="d-flex justify-content-center align-items-center gap-5">
          <span><i className=" me-3 bi bi-telephone-forward"></i>79191915131</span>
          <span><i className=" me-3 bi bi-envelope"></i> aryansrivastav2121@gmail.com</span>
        </Container>
      </div>
      <Navbar bg="white" variant="light" expand="md" className="px-3 shadow-sm">
        <Container fluid>
          <Navbar.Brand href="#"><img src="/images/logo.png"style={{width:"70px",marginLeft:"40px"}} alt="" /></Navbar.Brand>
          <Navbar.Toggle aria-controls="offcanvasNavbar" onClick={handleShow} className="border-0">
            <i className="bi bi-text-right" style={{color:"darkblue", fontSize:"30px"}}></i>
          </Navbar.Toggle>
          <Navbar.Collapse className="d-none d-md-flex">
            <ul className="navbar-nav ms-auto gap-4" style={{ marginRight: '250px' }}>
              <li className="nav-item">
                <Link href="/" className="nav-link" onClick={handleLinkClick}>Home</Link>
              </li>
              <li className="nav-item">
                <Link href="/components/about" className="nav-link" onClick={handleLinkClick}>About</Link>
              </li>
              <li className="nav-item">
                <Link href="/components/gallery" className="nav-link" onClick={handleLinkClick}>Gallery</Link>
              </li>
              <li className="nav-item">
                <Link href="/components/location" className="nav-link" onClick={handleLinkClick}>Location</Link>
              </li>
            </ul>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Offcanvas for mobile */}
      <Offcanvas show={show} onHide={handleClose} placement="end" className=" text-white"style={{backgroundColor:"darkblue"}}>
        <Offcanvas.Header closeButton closeVariant="black">
          <Offcanvas.Title><img src="/images/logo.png" style={{ width: "70px",marginTop:"20px" }} alt="" /></Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <ul className="navbar-nav flex-column gap-3">
            <li className="nav-item">
              <Link href="/" onClick={handleLinkClick} className="nav-link text-white border-bottom border-2 border-white-50 py-2">Home</Link>
            </li>
            <li className="nav-item">
              <Link href="/components/about" onClick={handleLinkClick} className="nav-link text-white border-bottom border-2 border-white-50 py-2">About</Link>
            </li>
            <li className="nav-item">
              <Link href="/components/gallery" onClick={handleLinkClick} className="nav-link text-white border-bottom border-2 border-white-50 py-2">Gallery</Link>
            </li>
            <li className="nav-item">
              <Link href="/components/location" onClick={handleLinkClick} className="nav-link text-white border-bottom border-2 border-white-50 py-2">Location</Link>
            </li>
          </ul>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}
