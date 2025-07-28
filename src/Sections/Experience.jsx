import React from 'react'
import style from './Experience.module.css'
const Experience = () => {
    return (
        <div className={style.container} id='experience'>
                <div className={style.head} data-aos="fade-up" data-aos-duration="800ms">Experience</div>
                <div className={style.circle} data-aos="fade-up" data-aos-duration="800ms"></div>
                <div className={style.box} data-aos="fade-up" data-aos-duration="800ms">
                <div className={style.title}>Web Developer Intern</div>
                <div className={style.title}>Company: <span className={style.text}>Alo Info Tech, Nagercoil Parvathipuram.</span></div>
                <div className={style.title}>Duration: <span className={style.text}>6 Months.</span></div>
                <div className={style.title}>Work: <span className={style.text}>Developed responsive web interfaces using HTML, CSS, and JavaScript during my internship.</span></div>
                </div>
        </div>
    )
}

export default Experience