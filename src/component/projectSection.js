import React from 'react';
import SectionHeading from './sectionHeading';
import { Project } from '../Data/portfolioData';
import { HeartPulse, CalendarCheck, ShieldPlus, BadgeCheck } from 'lucide-react';

function ProjectSection() {
    return (
        <section id="projects" className=" py-lg-5 py-5">
            <div className="section-shell">
                <SectionHeading
                    name='Project'
                    description={Project[0].description}
                    title={Project[0].title}
                />
                <div className="row g-4">
                    <div className="col-lg-8">
                        <artical className="feature-card h-100 " style={{ display:'block' }}>
                            <div className="d-flax falx-wrap align-items-center gap-3 mb-4">
                                <span className="pill-badge text-uppercase small fw-semibold">
                                    {Project[0].badge}
                                </span>
                            </div>
                            <div className="row g-3 mt-1" >
                            {
                                [
                                    {
                                        icon: HeartPulse,
                                        label: 'Donation Flow',
                                        text: 'Helps manage donation activity in an organized way.',
                                    },
                                    {
                                        icon: CalendarCheck, // New Icon for Appointments
                                        label: 'Appointment System',
                                        text: 'Schedule and manage hospital check-ups with ease.',
                                    },
                                    {
                                        icon: ShieldPlus,
                                        label: 'Emergency Requests',
                                        text: 'Supports urgent request visibility for faster action.',
                                    },
                                    {
                                        icon: BadgeCheck,
                                        label: 'Dual Interface',
                                        text: 'Built for both Users and Hospitals in one platform.',
                                    },
                                ].map(({ icon: Icon, label, text }) => (
                                    <div key={label} className="col-md-4">
                                        <div className="info-card mb-3 h-100 ">
                                            <Icon size={24} className="text-info mb-3"/>
                                            <h3 className='h5 text-white'>{label}</h3>
                                            <p className='card-copy mb-0'>{text}</p>
                                        </div>
                                    </div>
                                ))
                            }
                            </div>




                        </artical>
                    </div>

                    <div className="col-lg-4">
                            <div className="feature-card h-100">
                                <h3 className="h4 white-text">"Project Highlights"</h3>
                                <div className="d-gird gap-3 mt-4">
                                    {Project[0].highlights.map((item) => (
                                     <div key={item} className="info-card mt-2">
                                            <p className='card-copy mb-0'>{item}</p>
                                        </div>
                                    ))}
                                </div>

                            </div>
                    </div>
                </div>
            </div>





        </section>

    );
}

export default ProjectSection;  