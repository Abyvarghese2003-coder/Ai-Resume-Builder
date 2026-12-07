import React from 'react'
import { FaPhoneVolume, FaSquareInstagram, FaTwitter, FaWhatsapp } from 'react-icons/fa6'
import { IoMail } from 'react-icons/io5'

export default function Footer() {
  return (
    <div style={{height:'300px',backgroundColor:'#14151a'}} className='container-fluid text-light p-5'>
      <div className='row'>
        <div className='col-lg-4'>
          <h4>Ai Resume Builder</h4>
          <p style={{textAlign:'justify'}}>AI Rbuilder is a smart resume builder designed to simplify job applications. Easily organize your skills, education, and experience into modern templates and export your resume anytime</p>
        </div>
        <div className='col-lg-4'></div>
        <div className='col-lg-4'>
          <h4>Contact us</h4>
          <p><IoMail /> resumeBuilder@gmail.com</p>
          <p><FaPhoneVolume /> 98102348889</p>
          <h5 className='my-3'>Connect with us</h5>
          <div className='fs-5'>
            <FaSquareInstagram />
            <FaTwitter className='mx-4' />
            <FaWhatsapp />
          </div>
        </div>
        <div className='col-lg-4'></div>

      </div>
      <h6 className='text-center my-3'>Designed & built with using React</h6>
    </div>
  )
}
