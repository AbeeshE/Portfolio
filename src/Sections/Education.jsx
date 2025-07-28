import React from 'react'
import style from './Education.module.css'
const Education = () => {
    return (
        <div className={style.container} id='education'>
            <div className={style.head} data-aos="fade-up" data-aos-duration="800ms">Education</div>
            <div className={style.flex}>
                <div className={style.box} data-aos="fade-up" data-aos-duration="800ms">

                    <div className={style.degree}>
                        {/* <div className={style.icon}><i class="fa-solid fa-graduation-cap"></i> </div> */}
                        Bachelor of Computer Applications</div>
                    <div className={style.class}>Manonmaniam Sundaranar University, Tirunelveli</div>
                    <div className={style.class}>2022 - 2025</div>
                </div>
                <div className={style.box} data-aos="fade-up" data-aos-duration="800ms">
                    <div className={style.degree}>
                        {/* <div className={style.icon}><i class="fa-solid fa-school"></i></div> */}
                        Higher Secondary Education</div>
                    <div className={style.class}>St Joseph's Hr Sec School, Mulagumoodu</div>
                    <div className={style.class}>2019 - 2021</div>
                </div>
            </div>
        </div>
    )
}

export default Education