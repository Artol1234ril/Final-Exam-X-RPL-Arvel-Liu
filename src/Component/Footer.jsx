import '../Styling/footer.css';
import { GoArrowRight } from "react-icons/go";
export default function Footer() {
  return (
    <footer className='footer-main'>
      <div className='footer-container'>
        

        <div className='footer-logo'>
          <h1 className='footer-logo-title'>team<span>.</span></h1>
          <p className='footer-logo-text'>Collaboration platform<br/>for modern team</p>
        </div>


        <div className='footer-inside'>
          <h1 className='footer-title'>Company</h1>
          <p className='footer-text'>Product</p>  
          <p className='footer-text'>Blog</p>
          <p className='footer-text'>Support</p>                  
        </div>

        <div className='footer-inside'>
          <h1 className='footer-title'>Features</h1>
          <p className='footer-text'>Screen Sharing</p>  
          <p className='footer-text'>iOS & Android Apps</p>
          <p className='footer-text'>File Sharing</p>  
          <p className='footer-text'>User Management</p>                  
        </div>

        <div className='footer-inside'>
          <h1 className='footer-title'>Contact Us</h1>
          <p className='footer-text'>info@teamapp.com</p>  
          <p className='footer-text'>1-800-200-300</p>
          <p className='footer-text'>1010 Sunset Blv.<br/>Palo Alto, California</p>                  
        </div>

        <div className='footer-inside'>
          <h1 className='footer-title'>Stay up to date</h1>
          <p className='footer-text subtitle-spaced'>Subscribe to our newsletter</p>  
          <div className='footer-input-wrapper'>
            <input type='email' placeholder='Email' className='footer-input' />
            <button className='footer-input-submit' aria-label='Submit'><GoArrowRight /></button>
          </div>
        </div>

        <div className='copyright'>
          © Copyright Team Inc.
        </div>

      </div>
    </footer>
  );
}