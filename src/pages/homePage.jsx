import { Link } from 'react-router-dom';
import './homePage.css';

export default function HomePage() {
    return (
        <div className="home-container">

            <main className="home-main">
                <h2>Home Page</h2>
                <p>This is a clean and modern home page layout.</p>
                <button>Get Started</button>
                <Link to="/login">Login</Link>
            </main>

            <footer className="home-footer">
                <p>&copy; 2025 Your Company. All rights reserved.</p>
            </footer>
        </div>
    );
}