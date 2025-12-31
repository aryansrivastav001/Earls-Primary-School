"use client"
import { Carousel } from "react-bootstrap";


export default function Layout() {
  return (
    <>
    <div className="container-fluid p-0">
      <Carousel>
        <Carousel.Item interval={3000}>
          <img
            className="d-block w-100"
            src="/images/schoolname.jpg"
            alt="First slide"
            style={{ height: "700px", objectFit: "cover" }}
          />
        </Carousel.Item>
        <Carousel.Item interval={3000}>
          <img
            className="d-block w-100"
            src="/images/schoolstudent.jpg"
            alt="Second slide"
            style={{ height: "700px", objectFit: "cover" }}
          />
        </Carousel.Item>
      </Carousel>
    </div>
    <div className="container">
      <div className="row"style={{marginTop:"100px"}}>
        <div className="col-md-6">
          <img src="images/dubbleimag.png"className="img-fluid "style={{width:"500px"}}/>
        </div>
        <div className="col-md-6 mt-3 border-start  border-primary">
          <h3 style={{color:"darkblue",fontWeight:"bold"}}><i className="bi bi-book"style={{color:"darkblue"}}></i> About Out School</h3>
          <h1  style={{fontWeight:"bold"}}>An Indrouction TO </h1>
          <h1 style={{fontWeight:"bold"}}>Out School</h1>
          <p>Unlocked To your poential shape a brighter a tomprrow with<br/>Academix where innivation knowledge and opportunities Come together path way together path way from your success </p>
          <h4 style={{color:"darkblue",fontWeight:"bold"}}> <i className="bi bi-arrow-bar-right"></i> Building Trust</h4>
           <h4 style={{color:"darkblue",fontWeight:"bold"}}> <i className="bi bi-arrow-bar-right"></i> Our Trust</h4>
        </div>
      </div>
    </div>
    <div className="container shadow-lg text-center mt-5 p-5"style={{backgroundColor:"darkblue"}}>
    <div className="row">
      <div className="col-12 col-md-3">
        <h1 style={{color:"white"}}>10k</h1>
        <p style={{color:"white"}}>Students</p>
      </div>
      <div className="col-12 col-md-3">
        <h1 style={{color:"white"}}>3000</h1>
        <p style={{color:"white"}}>Proressors</p>
      </div>
      <div className="col-12 col-md-3"> <h1 style={{color:"white"}}>48k</h1>
        <p style={{color:"white"}}>Programs</p></div>
      <div className="col-12 col-md-3"> <h1 style={{color:"white"}}>20k</h1>
        <p style={{color:"white"}}>Research</p></div>
    </div>
    </div>
    <div className="container mt-5">
      <h1 style={{fontWeight:"bold"}}>The Reasons</h1>
      <h1 style={{fontWeight:"bold"}}>To Choose <span style={{color:"darkblue"}}>Earls Hall Primmary School</span></h1>
    </div>
    <div className="container shadow-lg mt-3 p-3 d-flex justify-content-center">
     <div className="row">
      <div className="col-12 col-md-4 text-center p-3 border-end border-primary"><i className="bi bi-award-fill"style={{color:"darkblue",fontSize:"50px"}}></i>
       <h4>Expert Faculity</h4>
       <p>Learn from hight qulity Professors dedicated to guidng to wards academic and professional success</p>
      </div>
       <div className="col-12 col-md-4 text-center p-3 border-end border-primary"><i className="bi bi-award-fill"style={{color:"darkblue",fontSize:"50px"}}></i>
       <h4>Modern Facilities</h4>
       <p>Learn from hight qulity Professors dedicated to guidng to wards academic and professional success</p></div>
        <div className="col-12 col-md-4 text-center ">
          <i className="bi bi-award-fill"style={{color:"darkblue",fontSize:"50px"}}></i>
          <h4>Industry Connection</h4>
       <p>Learn from hight qulity Professors dedicated to guidng to wards academic and professional success</p>
        </div>
     </div>
    </div>
    <div className="container-fluid mt-5 text-center p-5"
       style={{backgroundColor:"darkblue"}}>
      <h1 style={{color:"white",fontWeight:"darkbold"}}>School Management</h1>
    </div>

    {/*teacher*/}
    <div className="container-fluid d-flex justify-content-center p-3"style={{backgroundColor:"darkblue"}}>
       <div className="row text-center ">
        <div className="col-12 col-md-6 col-lg-3 pb-3">
         <img src="/images/teacher3 (1).png"className="shadow-lg d-block mx-auto"style={{width:"250px"}}/>
         <h3 style={{color:"white",marginTop:"10px"}}>Aryan Srivatav</h3>
         <h5 style={{color:"white"}}>Director</h5>
        </div>
        <div className="col-12 col-md-6 col-lg-3 pb-3">
           <img src="/images/teacher3 (3).png"className="shadow-lg d-block mx-auto"style={{width:"250px"}}/>
            <h3 style={{color:"white",marginTop:"10px"}}>Harsh Srivatav</h3>
         <h5 style={{color:"white"}}>Teacher</h5>
        </div>
        <div className="col-12 col-md-6 col-lg-3 pb-3">
           <img src="/images/teacher3 (2).png"className="shadow-lg d-block mx-auto"style={{width:"250px"}}/>
            <h3 style={{color:"white",marginTop:"10px"}}>Subham Srivatav</h3>
         <h5 style={{color:"white"}}>Teacher</h5>
        </div>
        <div className="col-12 col-md-6 col-lg-3 pb-3">
           <img src="/images/teacher3 (3).png"className="shadow-lg d-block mx-auto"style={{width:"250px"}}/>
            <h3 style={{color:"white",marginTop:"10px"}}>Ankit Srivatav</h3>
         <h5 style={{color:"white"}}>Teacher</h5>
        </div>
      </div>
    </div>

    <div className="container text-center mt-5">
      <h1 style={{fontWeight:"bold",color:"darkblue"}}>Director Message...</h1>
    </div>
   <div className="container d-flex justify-content-center mt-5">
    <img src="/images/teacher3 (1).png"className="img-fluid"style={{width:"250px"}}/>
   </div>
   <div className="container mt-3 text-center">
   <p>Your impact on our lives can never be forgotten. You always inspire us to do our best for the students.</p>
   <p>Thank you so much, sir. Thank you sir, for being such a great and exceptional leader, for managing the entire school and us distinctively.</p>
   <p>Greetings from the Principal's Desk, As we stand on the threshold of a new academic session, I extend a hearty and warm welcome to all my students, staff and parents</p>
   <p>academic year is a new height scaled, another dream realized with new targets set for the future.</p>
   </div>
    <div className="container text-center mt-5">
      <h1 style={{fontWeight:"bold",color:"darkblue"}}>Our Family</h1>
    </div>
    <div className="container mt-5 d-flex justify-content-center">
    <img src="/images/Our-staff.jpg"className="img-fluid"/>
    </div>
  </>
  );
}
