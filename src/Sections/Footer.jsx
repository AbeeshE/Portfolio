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
            <Link to="home" className={style.endlink} smooth={true} offset={-100} duration={500}>Home</Link>
            <Link to="education" className={style.endlink}  smooth={true} offset={-100} duration={500}>Education</Link>
            <Link to="experience" className={style.endlink}  smooth={true} offset={-100} duration={500}>Experince</Link>
            <Link to="skills" className={style.endlink}  smooth={true} offset={-100} duration={500}>Skills</Link>
            <Link to="project" className={style.endlink}  smooth={true} offset={-100} duration={500}>Project</Link>
            <Link to="about" className={style.endlink}  smooth={true} offset={-100} duration={500}>About</Link>
            <Link to="contact" className={style.endlink}  smooth={true} offset={-100} duration={500}>Contact</Link>
          </div>
        </div>
        <hr />
        <div className={style.end}>© 2025 Abeesh. All rights reserved.</div>
      </footer>
    </div>
  )
}

export default Footer