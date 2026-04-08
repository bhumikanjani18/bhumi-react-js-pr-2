import React from 'react'
import './Service.css'
import { BsActivity } from "react-icons/bs";
import { BsBoundingBoxCircles } from "react-icons/bs";
import { BsCalendar4Week } from "react-icons/bs";
import { BsBroadcast } from "react-icons/bs";

const Service = () => {
    return (
        <section className='service'>
            <div className='container'>
                <div className='service-content'>
                    <h1 className="play-fair fs-2 fw-bold pb-4 mb-4 section-title" data-aos="fade-up" data-aos-duration="1000">Service</h1>
                    <p className='mb-4 pb-4' data-aos="fade-up" data-aos-duration="1000">
                        Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit
                    </p>
                    <div className='row'>
                        <div className='col-md-3'>
                            <div className='service-card p-4 d-flex justify-content-between flex-column h-100 position-relative overflow-hidden z-1'>
                                <div className='service-card-icon my-2'>
                                    <BsActivity />
                                </div>
                                <div className='service-card-content'>
                                    <h5 className='play-fair py-2 fw-bold'>Lorem ipsum</h5>
                                    <p className='py-2'>
                                        Voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className='col-md-3'>
                            <div className='service-card p-4 d-flex justify-content-between flex-column h-100 position-relative overflow-hidden z-1'>
                                <div className='service-card-icon my-2'>
                                    <BsBoundingBoxCircles />
                                </div>
                                <div className='service-card-content'>
                                    <h5 className='play-fair py-2 fw-bold'>Sed ut perspici</h5>
                                    <p className='py-2'>
                                        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore, Lorem, ipsum.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className='col-md-3'>
                            <div className='service-card p-4 d-flex justify-content-between flex-column h-100 position-relative overflow-hidden z-1'>
                                <div className='service-card-icon my-2'>
                                    <BsCalendar4Week />
                                </div>
                                <div className='service-card-content'>
                                    <h5 className='play-fair py-2 fw-bold'>Magni Dolores</h5>
                                    <p className='py-2'>
                                        Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className='col-md-3'>
                            <div className='service-card p-4 d-flex justify-content-between flex-column h-100 position-relative overflow-hidden z-1'>
                                <div className='service-card-icon my-2'>
                                    <BsBroadcast />
                                </div>
                                <div className='service-card-content'>
                                    <h5 className='play-fair py-2 fw-bold'>Nemo Enim</h5>
                                    <p className='py-2'>
                                        At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Service
