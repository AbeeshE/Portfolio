import React, { useState, useEffect } from 'react';
import style from './Nav.module.css';
import { Link } from 'react-scroll';

const Nav = () => {
  const [menu, setMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const handleLinkClick = () => {
    setMenu(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={style.navbar} data-aos="fade-up" data-aos-duration="800ms">
      <nav>
        <div className={`${style.container} ${isScrolled ? style.scrollActive : ''}`}>
          <div className={style.logo}>
            <div className={style.logotext}>Abeesh</div>
          </div>
          <div></div>
          <div className={style.flex}>
            <div className={style.links}>
              <ul>
                <li><Link to="home" smooth={true} offset={-100} duration={500}>Home</Link></li>
                <li><Link to="education" smooth={true} offset={-100} duration={500}>Education</Link></li>
                <li><Link to="experience" smooth={true} offset={-100} duration={500}>Experience</Link></li>
                <li><Link to="skills" smooth={true} offset={-100} duration={500}>Skills</Link></li>
                <li><Link to="project" smooth={true} offset={-100} duration={500}>Project</Link></li>
                <li><Link to="about" smooth={true} offset={-100} duration={500}>About</Link></li>
                <li><Link to="contact" smooth={true} offset={-100} duration={500}>Contact</Link></li>
              </ul>
            </div>
            {menu && (
              <div className={style.mblinks}>
                <ul>
                  <li><Link to="home" smooth={true} offset={-100} duration={500} onClick={handleLinkClick}>Home</Link></li>
                  <li><Link to="education" smooth={true} offset={-100} duration={500} onClick={handleLinkClick}>Education</Link></li>
                  <li><Link to="experience" smooth={true} offset={-100} duration={500} onClick={handleLinkClick}>Experience</Link></li>
                  <li><Link to="project" smooth={true} offset={-100} duration={500} onClick={handleLinkClick}>Project</Link></li>
                  <li><Link to="skills" smooth={true} offset={-100} duration={500} onClick={handleLinkClick}>Skills</Link></li>
                  <li><Link to="about" smooth={true} offset={-100} duration={500} onClick={handleLinkClick}>About</Link></li>
                  <li><Link to="contact" smooth={true} offset={-100} duration={500} onClick={handleLinkClick}>Contact</Link></li>
                </ul>
              </div>
            )}
            <div className={style.socialicons}>
              <a href="https://www.linkedin.com/in/abeeshe05" target="_blank" rel="noreferrer" className={style.icon}>
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="https://mail.google.com/mail/?view=cm&to=abeeshe05@gmail.com" target="_blank" rel="noreferrer" className={style.icon}>
                <i className="fa-solid fa-envelope"></i>
              </a>
              <a href="https://github.com/AbeeshE" target='blank' className={style.icon}><i className="fa-brands fa-github"></i></a>
            </div>
            <div className={style.mbnav}>
              <button onClick={() => setMenu(!menu)}><i className="fa-solid fa-bars"></i></button>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Nav;
