import React from "react";
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import './index.css'


const Footer = () => {
    return ( 
        <div className="footer-section">
            <div className="first-section">
                <div>
                    <h1>BE THE FIRST TO KNOW</h1>
                    <p>Sign up for updates from metta muse</p>
                    <input type = "text" placeholder="Enter youe e-mail"/>
                    <button>SUBSCRIBE</button>
                </div>
                <div>
                    <h1>CONTACT US</h1>
                    <p>+44 221 133 5360</p>
                    <p>customercare@mettamuse.com</p>
                    <h1>CURRENCY</h1>
                    <h3>USD</h3>
                    <p>Transactions will be completed in Euros and a currency reference is available on hover.</p>
                </div>
            </div>
            <hr />
            <div className="second-section">
                <div>
                    <h1>metta muse</h1>
                    <p>About Us</p>
                    <p>Stories</p>
                    <p>Artisans</p>
                    <p>Boutiques</p>
                    <p>Contact Us</p>
                    <p>EU Compliance Docs</p>
                </div>
                <div>
                    <h1>QUICK LINKS</h1>
                    <p>Orders & Shipping</p>
                    <p>Join/Login as seller</p>
                    <p>payment & Pricing</p>
                    <p>Return & Refunds</p>
                    <p>FAQs</p>
                    <p>Privacy Policy</p>
                    <p>Terms & Conditions</p>
                </div>
                <div>
                    <h1>FOLLOW US</h1>
                    <InstagramIcon />
                    <LinkedInIcon />
                
                    <h3>metta muse ACCEPTS</h3>
                
                </div>

                
            </div>

        </div>
    )
}

export default Footer