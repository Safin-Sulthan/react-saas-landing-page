import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          <h2>SaaSify</h2>
          <p>Build your SaaS faster with modern tools.</p>
        </div>

        <div className="footer-links">
          <h4>Product</h4>
          <p>Features</p>
          <p>Pricing</p>
          <p>Integrations</p>
        </div>

        <div className="footer-links">
          <h4>Company</h4>
          <p>About</p>
          <p>Blog</p>
          <p>Careers</p>
        </div>

        <div className="footer-links">
          <h4>Support</h4>
          <p>Help Center</p>
          <p>Contact</p>
          <p>Status</p>
        </div>
      </div>

      <div className="copyright">© 2026 SaaSify. All rights reserved.</div>
    </footer>
  );
}

export default Footer;
