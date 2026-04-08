import React from 'react'
import './Skills.css'

const Skills = () => {
    return (
        <>
            <section className='skills'>
                <div className='container'>
                    <div className='skill-content'>
                        <h1 className="play-fair fs-2 fw-bold pb-4 mb-4 section-title" data-aos="fade-up" data-aos-duration="1000">Skills</h1>
                        <p className='mb-4 pb-4' data-aos="fade-up" data-aos-duration="1000">Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
                        <div className='row'>
                            <div className='col-6'>
                                <ul className='d-flex justify-content-between ps-0 mb-1'>
                                    <li className='list-unstyled play-fair fs-small fw-bold text-uppercase'>HTML</li>
                                    <li className='list-unstyled play-fair fs-small fw-bold'>100%</li>
                                </ul>
                                <div className="progress rounded-0 mb-4">
                                    <div className="progress-bar bg-acent" style={{ width: '100%' }} data-aos="fade-right" data-aos-duration="900" />
                                </div>
                                <ul className='d-flex justify-content-between ps-0 mb-1'>
                                    <li className='list-unstyled play-fair fs-small fw-bold text-uppercase'>CSS</li>
                                    <li className='list-unstyled play-fair fs-small fw-bold'>90%</li>
                                </ul>
                                <div className="progress rounded-0 mb-4">
                                    <div className="progress-bar bg-acent" data-aos="fade-right" data-aos-duration="900" style={{ width: '90%' }} />
                                </div>
                                <ul className='d-flex justify-content-between ps-0 mb-1'>
                                    <li className='list-unstyled play-fair fs-small fw-bold text-uppercase'>JAVASCRIPT</li>
                                    <li className='list-unstyled play-fair fs-small fw-bold'>75%</li>
                                </ul>
                                <div className="progress rounded-0 mb-4">
                                    <div className="progress-bar bg-acent" data-aos="fade-right" data-aos-duration="900" style={{ width: '75%' }} />
                                </div>
                            </div>
                            <div className='col-6'>
                                <ul className='d-flex justify-content-between ps-0 mb-1'>
                                    <li className='list-unstyled play-fair fs-small fw-bold text-uppercase'>PHP</li>
                                    <li className='list-unstyled play-fair fs-small fw-bold'>80%</li>
                                </ul>
                                <div className="progress rounded-0 mb-4" >
                                    <div className="progress-bar bg-acent" data-aos="fade-right" data-aos-duration="900" style={{ width: '80%' }} />
                                </div>
                                <ul className='d-flex justify-content-between ps-0 mb-1'>
                                    <li className='list-unstyled play-fair fs-small fw-bold text-uppercase'>WordPress/CMS</li>
                                    <li className='list-unstyled play-fair fs-small fw-bold'>90%</li>
                                </ul>
                                <div className="progress rounded-0 mb-4" >
                                    <div className="progress-bar bg-acent" data-aos="fade-right" data-aos-duration="900" style={{ width: '90%' }} />
                                </div>
                                <ul className='d-flex justify-content-between ps-0 mb-1'>
                                    <li className='list-unstyled play-fair fs-small fw-bold text-uppercase'>Photoshop</li>
                                    <li className='list-unstyled play-fair fs-small fw-bold'>55%</li>
                                </ul>
                                <div className="progress rounded-0 mb-4" >
                                    <div className="progress-bar bg-acent" data-aos="fade-right" data-aos-duration="900" style={{ width: '55%' }} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Skills
