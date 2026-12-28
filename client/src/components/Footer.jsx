import { Link } from 'react-router-dom';

const Footer = () => (
    <footer className="main-footer">
        <div className="container footer-grid">
            <div className="footer-brand">
                <img src={`${import.meta.env.BASE_URL}media/brand/logo-mark.webp`} alt="" />
                <div><strong>SUGANDHMAYA</strong><span>The art of ritual</span></div>
                <p>Pure, purposeful fragrance for slower mornings and sacred everyday moments.</p>
            </div>
            <div className="footer-column"><h2>Explore</h2><Link to="/shop">Shop all</Link><Link to="/#collection">Collection</Link><Link to="/#our-promise">Our story</Link><Link to="/privacy-policy">Privacy</Link></div>
            <div className="footer-column"><h2>Project</h2><span>Product showcase</span><span>Not currently for sale</span></div>
            <div className="footer-newsletter"><h2>A study in fragrance</h2><p>A showcase of the Sugandhmaya brand and collection.</p></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Sugandhmaya</span><span>Handcrafted with intention in India</span></div>
    </footer>
);

export default Footer;
