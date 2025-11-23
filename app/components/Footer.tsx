'use client'

import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-container">
        <div className="footer-links">
          <Link href="/about-us" aria-label="About Us page">
            About Us
          </Link>
          <Link href="/copyright" aria-label="Copyright information">
            Copyright
          </Link>
          <Link href="/terms" aria-label="Terms of use">
            Terms of Use
          </Link>
          <Link href="/privacy-policy" aria-label="Privacy policy">
            Privacy Policy
          </Link>
        </div>
        
        <div className="footer-info">
          <p>© {currentYear} Bad Time Simulator. All rights reserved.</p>
          <p className="disclaimer">
            Bad Time Simulator is a fan-made tribute to Undertale by Toby Fox. 
            This is not an official Undertale product.
          </p>
        </div>

        <div className="footer-social">
          <p>Share your victory!</p>
          <div className="social-links">
            <a 
              href="https://twitter.com/intent/tweet?text=I%20just%20survived%20Bad%20Time%20Simulator!%20Can%20you%20beat%20Sans?&url=https://bad-time-simulator-nextjs.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on Twitter"
            >
              🐦 Twitter
            </a>
            <a 
              href="https://www.facebook.com/sharer/sharer.php?u=https://bad-time-simulator-nextjs.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on Facebook"
            >
              📘 Facebook
            </a>
            <a 
              href="https://reddit.com/submit?url=https://bad-time-simulator-nextjs.vercel.app&title=Bad%20Time%20Simulator"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on Reddit"
            >
              🤖 Reddit
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
