
import './Style.css'
import { Link } from 'react-router-dom';
export default function Footer() {
    return (
    <footer>
        <div className="container">
            <div>
                <h2>BirdHealth</h2>
                <p>Comprehensive resources for bird health and disease management.</p>
            </div>
            <div>
                <h3>Quick Links</h3>
                <ul>
                    <Link to="/chapters"><li>Home</li></Link>
                    
                    
                </ul>
            </div>
        </div>
        <p className="copyright">
            © 2023 BirdHealth. All rights reserved.
        </p>
    </footer>
);
}
