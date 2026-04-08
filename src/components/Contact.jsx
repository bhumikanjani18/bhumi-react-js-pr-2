import React from 'react'
import { BsFillGeoAltFill } from "react-icons/bs"
import { BsTelephone } from "react-icons/bs"
import { BsEnvelope } from "react-icons/bs";
import './Contact.css'

const Contact = () => {
    return (
        <>
            <section className='contact'>
                <div className='container'>
                    <div className='contact-content'>
                        <h1 className="play-fair fs-2 fw-bold pb-4 mb-4 section-title" data-aos="fade-up" data-aos-duration="1000">Contact</h1>
                        <p className='mb-4 pb-4' data-aos="fade-up" data-aos-duration="1000">
                            Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit
                        </p>
                        <div className='row'>
                            <div className='col-md-4'>
                                <div className='contact-details d-flex align-items-center my-4'>
                                    <div className='contact-icon'>
                                        <BsFillGeoAltFill />
                                    </div>
                                    <ul>
                                        <li className='play-fair list-unstyled fw-bold mb-1'>Address</li>
                                        <li className='list-unstyled'>A108 Adam Street, New York, NY 535022</li>
                                    </ul>
                                </div>
                                <div className='contact-details d-flex align-items-center my-4'>
                                    <div className='contact-icon'>
                                        <BsTelephone />
                                    </div>
                                    <ul>
                                        <li className='play-fair list-unstyled fw-bold mb-1'>Call Us</li>
                                        <li className='list-unstyled'>+1 5589 55488 55</li>
                                    </ul>
                                </div>
                                <div className='contact-details d-flex align-items-center my-4'>
                                    <div className='contact-icon'>
                                        <BsEnvelope />
                                    </div>
                                    <ul>
                                        <li className='play-fair list-unstyled fw-bold mb-1'>Email Us</li>
                                        <li className='list-unstyled'>info@example.com</li>
                                    </ul>
                                </div>


                            </div>
                            <div className='col-md-8'>
                                <div className='row'>
                                    <div className='col-6'>
                                        <input type="text" placeholder='Your Name' className='w-100 my-3 p-2' />
                                    </div>
                                    <div className='col-6'>
                                        <input type="email" placeholder='Your Email' className='w-100 my-3 p-2' />
                                    </div>
                                </div>
                                <input type="text" placeholder='Subject' className='w-100 my-3 p-2' />
                                <textarea name="messsage" id="" placeholder='Message' rows={6} className='w-100 my-3 p-2'></textarea>
                                <div className='w-100 d-flex justify-content-center'>
                                    <button className='btn rounded-pill text-white btn-bg px-4 py-2'>
                                        Send Message
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Contact
