import React from 'react';
import style from './Contact.module.css';

const Contact = () => {
    const onSubmit = async (event) => {
        event.preventDefault();
        console.log("Submitting...");

        const formData = new FormData(event.target);
        formData.append("access_key", "87c952a5-2e06-4c30-b85e-db8273a8a4f1");

        try {
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData,
            });

            const data = await res.json();

            if (data.success) {
                console.log("Success", data);
                // alert("Message sent successfully!");
                event.target.reset();
            } else {
                console.log("Error", data);
                // alert("Message failed to send.");
            }
        } catch (error) {
            console.error("Fetch failed:", error);
            // alert("Failed to send message. Please try again later.");
        }
    };

    return (
        <div className={style.top} id='contact'>
            <div className={style.container} data-aos="fade-up" data-aos-duration="800">
                <div className={style.left} data-aos="fade-up" data-aos-duration="800">
                    <div className={style.text}>Get Ready To Work Together</div>
                    <div className={style.content}>
                        <div className={style.flexcontent}>
                            <div className={style.icon}><i className="fa-solid fa-envelope"></i></div>
                            <div className={style.para}>
                                <span className={style.textcolor}>E-Mail :</span>
                                <p> <a href='https://mail.google.com/mail/?view=cm&to=abeeshe05@gmail.com' target='blank' >abeeshe05@gmail.com</a></p>
                            </div>
                        </div>
                        <div className={style.flexcontent}>
                            <div className={style.icon}><i className="fa-solid fa-phone-volume"></i></div>
                            <div className={style.para}>
                                <span className={style.textcolor}>Contact :</span>
                                <p><a href="https://wa.me/918668082067" target="_blank">+91 8668082067</a></p>
                            </div>
                        </div>
                        <div className={style.flexcontent}>
                            <div className={style.icon}><i className="fa-solid fa-location-dot"></i></div>
                            <div className={style.para}>
                                <span className={style.textcolor}>Location :</span>
                                <p>KanyaKumari, Tamil Nadu</p>
                            </div>
                        </div>
                    </div>
                </div>
                <section data-aos="fade-up" data-aos-duration="800">
                    <form onSubmit={onSubmit}>
                        <div className={style.head}>Get In Touch</div>
                        <div className={style.inputbox}>
                            <input type="text" className={style.field} placeholder="Your Name" name="name" required />
                            <input type="email" className={style.field} placeholder="Your Email" name="email" required />
                        </div>
                        <div className={style.fieldmess}>
                            <textarea placeholder="Your Message" name="message" required></textarea>
                        </div>
                        <div className={style.btn}>
                            <button type="submit">Send Message</button>
                        </div>
                    </form>
                </section>
            </div>
        </div>
    );
};

export default Contact;
