import React from 'react'
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaSkype } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import './Footer.css'

const Footer = () => {
    return (
        <>
            <div className='footer'>
                <div className='footer-content py-5' data-aos="fade-up" data-aos-duration="1000">
                    <div className='container'>
                        <h1 className='play-fair text-center fw-bold'>Lonely</h1>
                        <p className='text-center fst-italic mb-5'>
                            Et aut eum quis fuga eos sunt ipsa nihil. Labore corporis magni eligendi fuga maxime saepe commodi placeat.
                        </p>
                        <div className='d-flex justify-content-center'>
                            <ul className='d-flex'>
                                <li className='list-unstyled mx-2 py-1 px-2 fs-5 text-white rounded-circle icon-bg'>
                                    <FaXTwitter />
                                </li>
                                <li className='list-unstyled mx-2 py-1 px-2 fs-5 text-white rounded-circle icon-bg'>
                                    <FaFacebook />
                                </li>
                                <li className='list-unstyled mx-2 py-1 px-2 fs-5 text-white rounded-circle icon-bg'>
                                    <FaInstagram />
                                </li>
                                <li className='list-unstyled mx-2 py-1 px-2 fs-5 text-white rounded-circle icon-bg'>
                                    <FaSkype />
                                </li>
                                <li className='list-unstyled mx-2 py-1 px-2 fs-5 text-white rounded-circle icon-bg'>
                                    <FaLinkedin />
                                </li>
                            </ul>
                        </div>
                        <hr />
                        <p className='text-center fs-sm text-secondary mb-0'>
                            Copyright <span className='fw-bold'>Lonely</span> All Rights Reserved
                        </p>
                        <p className='text-center fs-sm text-secondary'>Designed by <span className=''>Bhumi</span></p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer
