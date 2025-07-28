import React from 'react'
import {ReactTyped} from 'react-typed'
import style from './Home.module.css'
import resume from './assets/Abeesh_Full_Stack.pdf'
import { Link } from 'react-scroll';
const Home = () => {
  return (
    <div className={style.homepage} id='home'>
      <div className={style.container}>
        <div className={style.text}  data-aos="fade-up" data-aos-duration="800ms">
          I’m Abeesh<br />
          A <span className={style.highlight}>
            <ReactTyped
            strings={[
              "FullStack Developer",
              "React Developer",
              "Java Developer",
              "Tech Enthusiast"
            ]}
            typeSpeed={120}
            backSpeed={120}
            loop
            />
          </span>
        </div>
        <div className={style.content}  data-aos="fade-up" data-aos-duration="800ms" >
        A personal portfolio is a collection of my professional experience,
        educational background, and skills.
        </div>
        <div className={style.button}  data-aos="fade-up" data-aos-duration="800ms">
        <div className={style.btn}>
          <Link  to="contact"  smooth={true}  offset={-100}  duration={500}> <i className="fa-solid fa-share"></i>Hire me </Link>
        </div>
        <div className={style.btn}>
          <a href={resume} download={resume}><i className="fa-solid fa-file-arrow-down"></i> Resume</a>
        </div>
        </div>
      </div>
      <div className={style.rightimg}>
        {/* <div className={style.image}><img src={image} alt="" /></div> */}
      </div>
    </div>
  )
}

export default Home