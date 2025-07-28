import React from 'react'
import style from './Skills.module.css'
import htmlicon from './assets/html-icon.png'
import cssicon from './assets/css-icon.png'
import booststrap from './assets/boot-strap.png'
import javascript from './assets/java-script.png'
import react from './assets/react-icon.png'
import java from './assets/java.png'
import sprinboot from './assets/spring-boot.png'
import mysql from './assets/mysql.png'
import github from './assets/github.png'
const Skills = () => {
  return (
    <div className={style.container} id='skills'>
      <div className={style.head} data-aos="fade-up" data-aos-duration="800ms">My Skills</div>
      <div className={style.boxflex} data-aos="fade-up" data-aos-duration="800ms">
          <div className={style.box}><img src={htmlicon} alt="html-icon" />HTML</div>
          <div className={style.box}><img src={cssicon} alt="css-icon" />CSS</div>
          <div className={style.box}><span className={style.image}><img src={booststrap} alt="boost-strap" /> </span>Boost Strap</div>
          <div className={style.box}><img src={javascript} alt="java-script" />Java Script</div>
          <div className={style.box}><span className={style.image}><img src={react} alt="react" /> </span>React</div>
          <div className={style.box}><img src={java} alt="java" />Java</div>
          <div className={style.box}><span className={style.image1}><img src={sprinboot} alt="spring-boot" /></span>Spring Boot</div>
          <div className={style.box}><img src={mysql} alt="my-sql" />My Sql</div>
          <div className={style.box}><img src={github} alt="github" />GitHub</div>
      </div>
    </div>
  )
}

export default Skills