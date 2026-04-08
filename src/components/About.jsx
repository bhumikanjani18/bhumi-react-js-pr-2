import React from 'react'
import './About.css'
import profile from '../assets/about-profile-img.jpg'
import { BsChevronRight } from "react-icons/bs";

const About = () => {
    return (
        <section className='about'>
            <div className='container'>
                <div className='about-content'>
                    <h1 className="play-fair fs-2 fw-bold pb-4 mb-4 section-title" data-aos="fade-up" data-aos-duration="1000">About</h1>
                    <p className='mb-4 pb-4'data-aos="fade-up" data-aos-duration="1000">Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
                    <div className='row'>
                        <div className='col-lg-4'>
                            <img src={profile} alt="" className='w-100 d-block' data-aos="fade-right" data-aos-duration="1500" />
                        </div>
                        <div className='col-lg-8' data-aos="fade-left" data-aos-duration="1500">
                            <h4 className="play-fair fw-bold mb-3">
                                UI/UX Designer & Web Developer.
                            </h4>
                            <p className='fst-italic py-3'>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit,  incididunt ut labore et dolore magna aliqua.
                            </p>
                            <div className='row'>
                                <div className='col-6'>
                                    <ul className='ps-0'>
                                        <li className='list-unstyled mb-4 text-secondary'>
                                            <BsChevronRight className='acent-color' />
                                            <span className='fw-semibold px-2'>Birthday: </span>
                                            1 May 1995
                                        </li>
                                        <li className='list-unstyled mb-4 text-secondary'>
                                            <BsChevronRight className='acent-color' />
                                            <span className='fw-semibold px-2'>Website: </span>
                                            www.example.com
                                        </li>
                                        <li className='list-unstyled mb-4 text-secondary'>
                                            <BsChevronRight className='acent-color' />
                                            <span className='fw-semibold px-2'>Phone: </span>
                                            +123 456 7890
                                        </li>
                                        <li className='list-unstyled mb-4 text-secondary'>
                                            <BsChevronRight className='acent-color' />
                                            <span className='fw-semibold px-2'>City: </span>
                                            Surat
                                        </li>
                                    </ul>
                                </div>
                                <div className='col-6'>
                                    <ul className='ps-0'>
                                        <li className='list-unstyled mb-4 text-secondary'>
                                            <BsChevronRight className='acent-color' />
                                            <span className='fw-semibold px-2'>Age: </span>
                                            18
                                        </li>
                                        <li className='list-unstyled mb-4 text-secondary'>
                                            <BsChevronRight className='acent-color' />
                                            <span className='fw-semibold px-2'>Degree: </span>
                                            Master
                                        </li>
                                        <li className='list-unstyled mb-4 text-secondary'>
                                            <BsChevronRight className='acent-color' />
                                            <span className='fw-semibold px-2'>Email: </span>
                                            email@example.com
                                        </li>
                                        <li className='list-unstyled mb-4 text-secondary'>
                                            <BsChevronRight className='acent-color' />
                                            <span className='fw-semibold px-2'>Freelance: </span>
                                            Available
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <p>Officiis eligendi itaque labore et dolorum mollitia officiis optio vero. Quisquam sunt adipisci omnis et ut. Nulla accusantium dolor incidunt officia tempore. Et eius omnis. Cupiditate ut dicta maxime officiis quidem quia. Sed et consectetur qui quia repellendus itaque neque.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
