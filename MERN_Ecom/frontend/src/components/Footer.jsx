import React from 'react';
import '../componentStyles/Footer.css'
import { Phone, Mail, GitHub, LinkedIn, YouTube, Instagram } from '@mui/icons-material'

const Footer = () => {
    return (
        <div className='footer'>
            <div className='footer-container'>
                {/* Section1 */}
                <div className='footer-section contact'>
                    <h3>Contact Us</h3>
                    <p fontSize="small"><Phone />Phone: +91 9643951292</p>
                    <p fontSize="small"><Mail />Email : vipulpandey7047@gmail.com</p>
                </div>

                {/* Section2 */}
                <div className='footer-section social'>
                    <h3>Follow Me</h3>
                    <div className='social-links'>
                        <a href='' target='_blank'>
                            <GitHub className='social-icon' />
                        </a>
                        <a href='' target='_blank'>
                            <LinkedIn className='social-icon' />
                        </a>
                        <a href='' target='_blank'>
                            <YouTube className='social-icon' />
                        </a>
                        <a href='' target='_blank'>
                            <Instagram className='social-icon' />
                        </a>
                    </div>
                </div>

                {/* Section3 */}
                <div className='footer-section about'>
                    <h3>About</h3>
                    <p>This is Ecommerce Site</p>
                </div>
            </div>

            <div className='footer-bottom'>
                <p>&copy;  Vipul - All rights Reserved</p>
            </div>
        </div>
    )
}

export default Footer
