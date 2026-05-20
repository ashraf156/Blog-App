import { FC } from "react"
import { Link } from "react-router-dom"
import styles from "./Footer.module.css"

export const Footer: FC = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Footer Content Grid */}
        <div className={styles.content}>
          {/* Brand Section */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>BlogApp</h3>
            <p className={styles.description}>
              A modern platform for sharing ideas, stories, and knowledge with
              the world.
            </p>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink} title="Twitter">
                𝕏
              </a>
              <a href="#" className={styles.socialLink} title="LinkedIn">
                in
              </a>
              <a href="#" className={styles.socialLink} title="GitHub">
                ⚙️
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.section}>
            <h4 className={styles.columnTitle}>Explore</h4>
            <ul className={styles.links}>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <a href="#trending">Trending</a>
              </li>
              <li>
                <a href="#categories">Categories</a>
              </li>
              <li>
                <a href="#discover">Discover</a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className={styles.section}>
            <h4 className={styles.columnTitle}>Resources</h4>
            <ul className={styles.links}>
              <li>
                <a href="#blog">Blog</a>
              </li>
              <li>
                <a href="#docs">Documentation</a>
              </li>
              <li>
                <a href="#guides">Guides</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className={styles.section}>
            <h4 className={styles.columnTitle}>Legal</h4>
            <ul className={styles.links}>
              <li>
                <a href="#privacy">Privacy Policy</a>
              </li>
              <li>
                <a href="#terms">Terms of Service</a>
              </li>
              <li>
                <a href="#cookies">Cookie Policy</a>
              </li>
              <li>
                <a href="#contact">Contact 01223826043</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Bottom Section */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {currentYear} BlogApp. All rights reserved to ashraf.shehata156@gmail.com.
          </p>
          <p className={styles.tagline}>
            Made with <span className={styles.heart}>Ashraf Hamed</span> for creators
          </p>
        </div>
      </div>
    </footer>
  )
}
