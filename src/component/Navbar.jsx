import React from 'react'

function Navbar() {
  return (
    <div>
       <div className="  bg-primary fixed top-0 left-0 w-full z-50 d-flex gap-3 justify-content-between rounded-xl ps-2 pe-3  ">
          <div className="d-flex gap-4">
              <div>
                <i className="fa-solid fa-bars p-3 fs-5"></i>
              </div>
              <div className="mt-3 d-flex gap-3">
                <p className="fw-bold text-light">Home</p>
                <p className="text-light">Shop</p>
                <p className="text-light">Category</p>
                <p className="text-light">Other</p>
              </div>
          </div>

          <div className="d-flex gap-lg-4">
                <div className="">
                  <input className="form-control mt-2" type="text" placeholder="Search" />
                </div>
                <div>
                  <p className="mt-3 text-light">Login/Logout</p>
                </div>
          </div>
        </div>
    </div>
  )
}

export default Navbar
