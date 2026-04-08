import React from 'react'
import img1 from '../assets/p-1.jpg'
import img2 from '../assets/p-2.jpg'
import img3 from '../assets/p-3.jpg'
import img4 from '../assets/p-4.jpg'
import img5 from '../assets/p-5.jpg'
import img6 from '../assets/p-6.jpg'
import img7 from '../assets/p-7.jpg'
import img8 from '../assets/p-8.jpg'
import img9 from '../assets/p-9.jpg'
import { BsZoomIn } from "react-icons/bs";
import { FiLink } from "react-icons/fi";
import './Portfolio.css'

const Portfolio = () => {
    return (
        <section className='portfolio'>
            <div className='container'>
                <div className='portfolio-content'>
                    <h1 className="play-fair fs-2 fw-bold pb-4 mb-4 section-title" data-aos="fade-up" data-aos-duration="1000">
                        Portfolio
                    </h1>
                    <p className='mb-4 pb-4' data-aos="fade-up" data-aos-duration="1000">
                        Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit
                    </p>
                    <div className='d-flex justify-content-center'>
                        <ul className='d-flex list-unstyled'>
                            <li className='px-3 mx-1 py-1 bg-acent rounded-pill'>
                                <a href="javascript:void(0)" className='text-decoration-none text-white'>
                                    All
                                </a>
                            </li>
                            <li className='px-3 mx-1 py-1 bg-white rounded-pill'>
                                <a href="javascript:void(0)" className='text-decoration-none text-secondary-emphasis fst-normal fw-medium'>
                                    App
                                </a>
                            </li>
                            <li className='px-3 mx-1 py-1 bg-white rounded-pill'>
                                <a href="javascript:void(0)" className='text-decoration-none text-secondary-emphasis fst-normal fw-medium'>
                                    Card
                                </a>
                            </li>
                            <li className='px-3 mx-1 py-1 bg-white rounded-pill'>
                                <a href="javascript:void(0)" className='text-decoration-none text-secondary-emphasis fst-normal fw-medium'>
                                    Web
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className='row'>
                        <div className='col-md-4'>
                            <div className='row flex-column'>
                                <div className='img-content mb-4 position-relative overflow-hidden p-0'>
                                    <img src={img1} alt="" className='w-100 d-block' />
                                    <div className='img-details position-absolute w-100 py-3 px-4'>
                                        <ul className='d-flex list-unstyled align-items-center justify-content-between pb-0 mb-0'>
                                            <li>
                                                <span className='play-fair'>Branding 1</span>
                                                <br />
                                                <span style={{ fontSize: "14px" }}>Lorem ipsum dolor sit.</span>
                                            </li>
                                            <li className='text-secondary fs-4 pe-3'>
                                                <BsZoomIn /> <FiLink />
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                <div className='img-content mb-4 position-relative overflow-hidden p-0'>
                                    <img src={img4} alt="" className='w-100 d-block' />
                                    <div className='img-details position-absolute w-100 py-3 px-4'>
                                        <ul className='d-flex list-unstyled align-items-center justify-content-between pb-0 mb-0'>
                                            <li>
                                                <span className='play-fair'>Branding 2</span>
                                                <br />
                                                <span style={{ fontSize: "14px" }}>Lorem ipsum dolor sit.</span>
                                            </li>
                                            <li className='text-secondary fs-4 pe-3'>
                                                <BsZoomIn /> <FiLink />
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='col-md-4'>
                            <div className='row flex-column'>

                                <div className='img-content mb-4 position-relative overflow-hidden p-0'>
                                    <img src={img2} alt="" className='w-100 d-block' />
                                    <div className='img-details position-absolute w-100 py-3 px-4'>
                                        <ul className='d-flex list-unstyled align-items-center justify-content-between pb-0 mb-0'>
                                            <li>
                                                <span className='play-fair'>Branding 3</span>
                                                <br />
                                                <span style={{ fontSize: "14px" }}>Lorem ipsum dolor sit.</span>
                                            </li>
                                            <li className='text-secondary fs-4 pe-3'>
                                                <BsZoomIn /> <FiLink />
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className='img-content mb-4 position-relative overflow-hidden p-0'>
                                    <img src={img5} alt="" className='w-100 d-block' />
                                    <div className='img-details position-absolute w-100 py-3 px-4'>
                                        <ul className='d-flex list-unstyled align-items-center justify-content-between pb-0 mb-0'>
                                            <li>
                                                <span className='play-fair'>Branding 4</span>
                                                <br />
                                                <span style={{ fontSize: "14px" }}>Lorem ipsum dolor sit.</span>
                                            </li>
                                            <li className='text-secondary fs-4 pe-3'>
                                                <BsZoomIn /> <FiLink />
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className='img-content mb-4 position-relative overflow-hidden p-0'>
                                    <img src={img8} alt="" className='w-100 d-block' />
                                    <div className='img-details position-absolute w-100 py-3 px-4'>
                                        <ul className='d-flex list-unstyled align-items-center justify-content-between pb-0 mb-0'>
                                            <li>
                                                <span className='play-fair'>Branding 5</span>
                                                <br />
                                                <span style={{ fontSize: "14px" }}>Lorem ipsum dolor sit.</span>
                                            </li>
                                            <li className='text-secondary fs-4 pe-3'>
                                                <BsZoomIn /> <FiLink />
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='col-md-4'>
                            <div className='row flex-column'>
                                <div className='img-content mb-4 position-relative overflow-hidden p-0'>
                                    <img src={img3} alt="" className='w-100 d-block' />
                                    <div className='img-details position-absolute w-100 py-3 px-4'>
                                        <ul className='d-flex list-unstyled align-items-center justify-content-between pb-0 mb-0'>
                                            <li>
                                                <span className='play-fair'>Branding 6</span>
                                                <br />
                                                <span style={{ fontSize: "14px" }}>Lorem ipsum dolor sit.</span>
                                            </li>
                                            <li className='text-secondary fs-4 pe-3'>
                                                <BsZoomIn /> <FiLink />
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                <div className='img-content mb-4 position-relative overflow-hidden p-0'>
                                    <img src={img6} alt="" className='w-100 d-block' />
                                    <div className='img-details position-absolute w-100 py-3 px-4'>
                                        <ul className='d-flex list-unstyled align-items-center justify-content-between pb-0 mb-0'>
                                            <li>
                                                <span className='play-fair'>Branding 7</span>
                                                <br />
                                                <span style={{ fontSize: "14px" }}>Lorem ipsum dolor sit.</span>
                                            </li>
                                            <li className='text-secondary fs-4 pe-3'>
                                                <BsZoomIn /> <FiLink />
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className='img-content mb-4 position-relative overflow-hidden p-0'>
                                    <img src={img7} alt="" className='w-100 d-block' />
                                    <div className='img-details position-absolute w-100 py-3 px-4'>
                                        <ul className='d-flex list-unstyled align-items-center justify-content-between pb-0 mb-0'>
                                            <li>
                                                <span className='play-fair'>Branding 8</span>
                                                <br />
                                                <span style={{ fontSize: "14px" }}>Lorem ipsum dolor sit.</span>
                                            </li>
                                            <li className='text-secondary fs-4 pe-3'>
                                                <BsZoomIn /> <FiLink />
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className='img-content mb-4 position-relative overflow-hidden p-0'>
                                    <img src={img9} alt="" className='w-100 d-block' />
                                    <div className='img-details position-absolute w-100 py-3 px-4'>
                                        <ul className='d-flex list-unstyled align-items-center justify-content-between pb-0 mb-0'>
                                            <li>
                                                <span className='play-fair'>Branding 9</span>
                                                <br />
                                                <span style={{ fontSize: "14px" }}>Lorem ipsum dolor sit.</span>
                                            </li>
                                            <li className='text-secondary fs-4 pe-3'>
                                                <BsZoomIn /> <FiLink />
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Portfolio
