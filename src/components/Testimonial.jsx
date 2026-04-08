import React from 'react'
import test1 from '../assets/test-img-1.jpg'
import test2 from '../assets/test-img-2.jpg'
import test3 from '../assets/test-img-3.jpg'
import test4 from '../assets/test-img-4.jpg'
import test5 from '../assets/test-img-5.jpg'
import { FaQuoteLeft } from "react-icons/fa";
import { FaQuoteRight } from "react-icons/fa";
import './Testimonial.css'

const Testimonial = () => {
    return (
        <section className='testimonial' >
            <div className='container'>
                <div className='testimonial-content'>
                    <h1 className="play-fair fs-2 fw-bold pb-4 mb-4 section-title" data-aos="fade-up" data-aos-duration="1000" >
                        Testimonial
                    </h1>
                    <p className='mb-4 pb-4' data-aos="fade-up" data-aos-duration="1000" >
                        Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit
                    </p>
                    <div id="carousel-btn" className="carousel slide">
                        <div className="carousel-indicators">
                            <button type="button"
                                data-bs-target="#carousel-btn"
                                data-bs-slide-to={0} className="active" />
                            <button type="button"
                                data-bs-target="#carousel-btn"
                                data-bs-slide-to={1} />
                        </div>
                        <div className="carousel-inner">
                            <div className="carousel-item active">
                                <div className='row'>
                                    <div className='col-md-4'>
                                        <div className='carousel-item-content p-3 rounded-3'>
                                            <span className='carousel-icon d-inline-flex pb-2'>
                                                <FaQuoteLeft />
                                            </span>
                                            <span className='carousel-content fst-italic ps-2'>Export tempor illum tamen malis malis eram quae irure esse labore quem cillum quid malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.</span>
                                            <span className='carousel-icon pt-4 ps-3 pb-4'>
                                                <FaQuoteRight />
                                            </span>
                                            <img src={test1} alt="" className='w-25 d-block p-3 rounded-pill' />
                                            <h5 className='play-fair fw-bold'>Jena Karlis</h5>
                                            <h6 className='play-fair text-secondary'>Store Owner</h6>
                                        </div>
                                    </div>
                                    <div className='col-md-4'>
                                        <div className='carousel-item-content p-3 rounded-3'>
                                            <span className='carousel-icon d-inline-flex pb-2'>
                                                <FaQuoteLeft />
                                            </span>
                                            <span className='carousel-content fst-italic ps-2'>Export tempor illum tamen malis malis eram quae irure esse labore quem cillum quid malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.</span>
                                            <span className='carousel-icon pt-4 ps-3 pb-4'>
                                                <FaQuoteRight />
                                            </span>
                                            <img src={test2} alt="" className='w-25 d-block p-3 rounded-pill' />
                                            <h5 className='play-fair fw-bold'>Sara Willson</h5>
                                            <h6 className='play-fair text-secondary'>Designer</h6>
                                        </div>
                                    </div>
                                    <div className='col-md-4'>
                                        <div className='carousel-item-content p-3 rounded-3'>
                                            <span className='carousel-icon d-inline-flex pb-2'>
                                                <FaQuoteLeft />
                                            </span>
                                            <span className='carousel-content fst-italic ps-2'>Export tempor illum tamen malis malis eram quae irure esse labore quem cillum quid malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.</span>
                                            <span className='carousel-icon pt-4 ps-3 pb-4'>
                                                <FaQuoteRight />
                                            </span>
                                            <img src={test3} alt="" className='w-25 d-block p-3 rounded-pill' />
                                            <h5 className='play-fair fw-bold'>Matt Brandon</h5>
                                            <h6 className='play-fair text-secondary'>Freelancer</h6>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="carousel-item">
                                <div className='row'>
                                    <div className='col-md-4'>
                                        <div className='carousel-item-content p-3 rounded-3'>
                                            <span className='carousel-icon d-inline-flex pb-2'>
                                                <FaQuoteLeft />
                                            </span>
                                            <span className='carousel-content fst-italic ps-2'>Export tempor illum tamen malis malis eram quae irure esse labore quem cillum quid malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.</span>
                                            <span className='carousel-icon pt-4 ps-3 pb-4'>
                                                <FaQuoteRight />
                                            </span>
                                            <img src={test4} alt="" className='w-25 d-block p-3 rounded-pill' />
                                            <h5 className='play-fair fw-bold'>Soul Goodman</h5>
                                            <h6 className='play-fair text-secondary'>CEO & Founder</h6>
                                        </div>
                                    </div>
                                    <div className='col-md-4'>
                                        <div className='carousel-item-content p-3 rounded-3'>
                                            <span className='carousel-icon d-inline-flex pb-2'>
                                                <FaQuoteLeft />
                                            </span>
                                            <span className='carousel-content fst-italic ps-2'>Export tempor illum tamen malis malis eram quae irure esse labore quem cillum quid malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.</span>
                                            <span className='carousel-icon pt-4 ps-3 pb-4'>
                                                <FaQuoteRight />
                                            </span>
                                            <img src={test5} alt="" className='w-25 d-block p-3 rounded-pill' />
                                            <h5 className='play-fair fw-bold'>John Larson</h5>
                                            <h6 className='play-fair text-secondary'>Enterpreneur</h6>
                                        </div>
                                    </div>
                                    <div className='col-md-4'>
                                        <div className='carousel-item-content p-3 rounded-3'>
                                            <span className='carousel-icon d-inline-flex pb-2'>
                                                <FaQuoteLeft />
                                            </span>
                                            <span className='carousel-content fst-italic ps-2'>Export tempor illum tamen malis malis eram quae irure esse labore quem cillum quid malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.</span>
                                            <span className='carousel-icon pt-4 ps-3 pb-4'>
                                                <FaQuoteRight />
                                            </span>
                                            <img src={test1} alt="" className='w-25 d-block p-3 rounded-pill' />
                                            <h5 className='play-fair fw-bold'>Jena Karlis</h5>
                                            <h6 className='play-fair text-secondary'>Store Owner</h6>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div >
        </section >

    )
}

export default Testimonial
