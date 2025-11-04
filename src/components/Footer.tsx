import React from 'react'
import { FacebookIcon, InstagramIcon, TwitterIcon, LogoIcon } from './SocialIcons'

const Footer: React.FC = () => {
  return (
    <footer className="gn-footer">
      <div className="container footer-inner">
        <div className="footer-logo">
          <LogoIcon />
          <span style={{ fontWeight: 600, fontSize: 18, letterSpacing: 1 }}>GreenNest</span>
        </div>

        <div className="footer-social">
          <span style={{ fontWeight: 500, fontSize: 16, color: 'var(--muted)' }}>Social Links</span>
          <div className="footer-social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook"><FacebookIcon /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram"><InstagramIcon /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener" aria-label="Twitter"><TwitterIcon /></a>
          </div>
        </div>
      </div>
      <div className="footer-copyright">Copyright © 2025 - All right reserved</div>
    </footer>
  )
}

export default Footer
