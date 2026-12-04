import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import Logo from './Logo';

const platformLinks = [
  ['Core features', '/features'],
  ["Qur'an progress", '/features#quran'],
  ['Attendance', '/features#attendance'],
  ['Payments', '/features#finance'],
  ['Pricing', '/pricing'],
];

const companyLinks = [
  ['Our story', '/about'],
  ['Our values', '/about#values'],
  ['Educational impact', '/about#impact'],
  ['Contact', '/contact'],
  ['Privacy', '/privacy-policy'],
];

export default function Footer({ theme = 'light' }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="iqra-footer">
      <div className="iqra-container">
        <div className="iqra-footer-main">
          <div className="iqra-footer-brand">
            <Link to="/" className="iqra-brand-lockup iqra-footer-brand-lockup" aria-label="IqraHub Home">
              <Logo size="large" theme={theme === 'dark' ? 'dark' : 'light'} linkTo={null} />
            </Link>
            <p>
              Thoughtful technology for the people who teach, learn, and care for the Qur'an.
            </p>
            <a href="mailto:Delmarit43@gmail.com" className="iqra-footer-email">
              Delmarit43@gmail.com <ArrowUpRight size={15} />
            </a>
          </div>

          <div>
            <h2 className="iqra-footer-heading">Platform</h2>
            <ul className="iqra-footer-list">
              {platformLinks.map(([label, path]) => (
                <li key={path}><Link to={path} className="iqra-footer-link">{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="iqra-footer-heading">IqraHub</h2>
            <ul className="iqra-footer-list">
              {companyLinks.map(([label, path]) => (
                <li key={path}><Link to={path} className="iqra-footer-link">{label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="iqra-footer-newsletter">
            <span className="iqra-footer-eyebrow">Stay in the loop</span>
            <h2>Ideas for better learning communities.</h2>
            <p>Occasional notes on Qur'an education and the tools that support it.</p>
            {subscribed ? (
              <div className="iqra-footer-success" role="status">
                <CheckCircle2 size={16} />
                <span>JazakAllah Khayr! You're subscribed.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="iqra-footer-form">
                <label className="sr-only" htmlFor="iqra-footer-email">Email address</label>
                <input
                  id="iqra-footer-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Your email address"
                  required
                />
                <button type="submit" aria-label="Subscribe to updates">
                  <ArrowUpRight size={17} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="iqra-footer-bottom">
          <span>© 2026 IqraHub. Built with care for Qur'an education.</span>
          <div className="iqra-footer-legal">
            <Link to="/terms">Terms</Link>
            <Link to="/privacy-policy">Privacy</Link>
            <a href="/system/index.html#login">Platform sign in</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
