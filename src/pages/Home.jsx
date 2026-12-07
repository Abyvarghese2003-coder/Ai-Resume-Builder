import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
     {/*Landing */}
     <div style={{height:'100vh',backgroundImage:'url("/Business Meeting Scene.png")',backgroundAttachment:'fixed', backgroundSize:'cover'}} className='d-flex justify-content-center align-items-center'>
     <div style={{backgroundColor:'#14151a64'}} className='w-50 p-5 rounded text-light text-center'>
      <h2>Designed to get hired. Your skills. Your Story, your next job in all one</h2>
      <Link to={'/resume'} style={{backgroundColor:'#a07f68'}} className='btn text-light'>Make your resume with AI</Link>
     </div>
    </div> 
      {/*About */}
      <div className='container my-5'>
        <h1 className='text-center mb-5'>What AI RBuilder</h1>
        <div className='row'>
          <div className='col-lg-1'></div>
           <div className='col-lg-5'>
            <h6>Resume</h6>
            <p>An AI Resume Builder is a smart web application that uses Artificial Intelligence to help users create professional and ATS-friendly resumes effortlessly .</p>

                <h6>Cover Letters</h6>
                <p>Easily write professional cover letters .</p>

                <h6>Jobs</h6>
                <p>Automatically receive new and relevant job postings .</p>

                <h6>Applications</h6>
                <p>Effortlessly manage and track your job applications in an organized manner .</p>
           </div>
           <div className='col-lg-1'></div>
            <div className='col-lg-5'>
              <img width={'100%'} height={'400px'} src="/Professional Woman with CV.png" alt="" />

            
           </div>

        </div>

      </div>
      {/*banner */}
      <div style={{height:'80vh',backgroundImage:'url("/Professional Handshake.png")',backgroundSize:'cover',backgroundPosition:'center',backgroundAttachment:'fixed'}}>      </div>
      {/*testimony */}
      <div className='container my-5'>
        <h1 className='text-center mb-5'>Testimony</h1>
        <div className='row align-items-center'>
          <div className='col-lg-1'>
          </div>
          <div className='col-lg-5'>
            <h5>Trusted by professional worldwide</h5>
            <p style={{textAlign:'center'}}>At LiveCareer, we don't just help you create resumes - we help you landed professional or just starting out, our tools are designed to get result</p>
              <p style={{textAlign:'center'}}>In fact, users who used LiveCareer reported getting hired an average of 48 days faster</p>
                <p style={{textAlign:'center'}}>Join thousands of job-seekers who've fast-tracked their careers with a resume that truly stand out</p>

          </div>
          <div className='col-lg-1'>
          </div>
          <div className='col-lg-5'>
            <div className='row'>
              <div className="col-md-3">
              <img className='img-fluid p-3' src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
              </div>
                <div className="col-md-3">
              <img className='img-fluid p-3' src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
              </div>
                <div className="col-md-3">
              <img className='img-fluid p-3' src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
              </div>
                <div className="col-md-3">
              <img className='img-fluid p-3' src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
              </div>
                <div className="col-md-3">
              <img className='img-fluid p-3' src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
              </div>
                <div className="col-md-3">
              <img className='img-fluid p-3' src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
              </div>
                <div className="col-md-3">
              <img className='img-fluid p-3' src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
              </div>
                <div className="col-md-3">
              <img className='img-fluid p-3' src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
              </div>

            </div>
          </div>

        </div>
      </div>
    </>
    
  )
}

export default Home