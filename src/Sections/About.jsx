import React from 'react'
import style from './About.module.css'
import resume from './assets/Abeesh_Full_Stack.pdf'
import pic from './assets/Abee logo.jpg'
const About = () => {
  return (
    <div className={style.container} id='about'>
      <div className={style.head} data-aos="fade-up" data-aos-duration="800ms">About</div>
      <div className={style.flex}>
        <div className={style.left}>
          <div className={style.image}  data-aos="fade-up" data-aos-duration="800ms"><img src={pic} alt="Photo" /></div>
         
          <div className={style.btn}  data-aos="fade-up" data-aos-duration="800ms">
            <a href={resume} download={resume} ><i className="fa-solid fa-file-arrow-down"></i> <span>Download CV</span> </a>
          </div>
        </div>
        <div className={style.rigth}>
          <div className={style.top}  data-aos="fade-up" data-aos-duration="800ms">Hello! I’m Abeesh,</div>
          <div className={style.topcontent}  data-aos="fade-up" data-aos-duration="800ms">FullStack Developer | React Developer | Tech Enthusiast</div>
          <div className={style.content}  data-aos="fade-up" data-aos-duration="800ms">A passionate web developer with a strong foundation in frontend and backend technologies.</div>
           <div className={style.socialicons}  data-aos="fade-up" data-aos-duration="800ms">
            <a href="https://www.linkedin.com/in/abeeshe05" target='blank' className={style.icon}><i className="fab fa-linkedin-in"></i></a>
            <a href="https://mail.google.com/mail/?view=cm&to=abeeshe05@gmail.com" target='blank' className={style.icon}><i className="fa-solid fa-envelope"></i></a>
            <a href="https://github.com/AbeeshE" target='blank' className={style.icon}><i className="fa-brands fa-github"></i></a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About