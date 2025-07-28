import React from 'react'
import style from './Footer.module.css'
import { Link } from 'react-scroll';
const Footer = () => {
  return (
    <div className={style.container} data-aos="fade-down" data-aos-duration="800" >
      <footer>
        <div className={style.flex} >
          <div>
            <div className={style.head}>Abeesh</div>
            <div className={style.content}>FullStack Developer | React Developer | Tech Enthusiast</div>
          </div>
          <div className={style.links}>
            <Link to="home" smooth={true} offset={-100} duration={500}>Home</Link>
            <Link to="education" smooth={true} offset={-100} duration={500}>Education</Link>
            <Link to="experience" smooth={true} offset={-100} duration={500}>Experince</Link>
            <Link to="skills" smooth={true} offset={-100} duration={500}>Skills</Link>
            <Link to="project" smooth={true} offset={-100} duration={500}>Project</Link>
            <Link to="about" smooth={true} offset={-100} duration={500}>About</Link>
            <Link to="contact" smooth={true} offset={-100} duration={500}>Contact</Link>
          </div>
        </div>
        <hr />
        <div className={style.end}>© 2025 Abeesh. All rights reserved.</div>
      </footer>
    </div>
  )
}

export default Footer