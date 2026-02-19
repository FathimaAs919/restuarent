import logo from "../assets/logo1.jpg"; // adjust path to your logo image
import "../styles/Footer.css";
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section contact">
          <h4>CONNECT WITH US</h4>
          <p>📞 +91 1231231231</p>
          <p>✉ info@deepnetsoft.com</p>
        </div>

        <div className="footer-section logo-section">
          <img src={logo} alt="Deep Net Soft Logo" className="footer-logo" />
          <h2 className="footer-logo-text">
            DEEP <span className="net">NET</span> SOFT
          </h2>
          <div className="footer-social-icons">
            {/* Add your social icons here if any */}
          </div>
        </div>

        <div className="footer-section location">
          <h4>FIND US</h4>
          <p>First floor, Geo infopark,</p>
          <p>Infopark EXPY, Kakkanad</p>
        </div>

      </div>
      {/* Footer bottom row */}
      <div className="footer-bottom">
        <p className="footer-left">© 2026 Deep Net Soft. All rights reserved.</p>
        <div className="footer-right">
          <a href="/terms">Terms & Conditions</a>
          <span> | </span>
          <a href="/privacy">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
