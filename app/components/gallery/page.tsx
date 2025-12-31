"use client"

export default function GalleryPage() {
  return (
    <>
      {/* Header Section */}
      <div className="container-fluid text-white text-center py-5" style={{ backgroundColor: "darkblue" }}>
        <h1 className="fw-bold display-4">Our Gallery</h1>
        <p className="lead">Memorable Moments at Earls Hall Primary School</p>
      </div>

      {/* Gallery Grid Section */}
      <div className="container my-5">
        <div className="row g-4">

          {/* Image 1 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="shadow-sm rounded overflow-hidden">
              {/* Aap yahan src="" me apni image ka path daal dena */}
              <img src="/images/gallery1.jpeg" className="img-fluid w-100" style={{ height: "250px", objectFit: "cover" }} alt="Gallery 1" />
            </div>
          </div>

          {/* Image 2 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="shadow-sm rounded overflow-hidden">
              <img src="/images/gallery2.jpeg" className="img-fluid w-100" style={{ height: "250px", objectFit: "cover" }} alt="Gallery 2" />
            </div>
          </div>

          {/* Image 3 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="shadow-sm rounded overflow-hidden">
              <img src="/images/gallery3.jpeg" className="img-fluid w-100" style={{ height: "250px", objectFit: "cover" }} alt="Gallery 3" />
            </div>
          </div>

          {/* Image 4 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="shadow-sm rounded overflow-hidden">
              <img src="/images/gallery4.jpeg" className="img-fluid w-100" style={{ height: "250px", objectFit: "cover" }} alt="Gallery 4" />
            </div>
          </div>

          {/* Image 5 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="shadow-sm rounded overflow-hidden">
              <img src="/images/gallery5.jpeg" className="img-fluid w-100" style={{ height: "250px", objectFit: "cover" }} alt="Gallery 5" />
            </div>
          </div>

          {/* Image 6 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="shadow-sm rounded overflow-hidden">
              <img src="/images/gallery6.jpeg" className="img-fluid w-100" style={{ height: "250px", objectFit: "cover" }} alt="Gallery 6" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}