import React, { useState, useRef } from 'react'
import HCaptcha from '@hcaptcha/react-hcaptcha';
import BgLine from '../../src/assets/bg.svg'
import { MailIcon, Phone, MapPin  } from 'lucide-react'

const ContactMe = () => {

    const [result, setResult] = useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);
        formData.append("access_key", "671089e6-fb7e-4232-98cc-887d60b4b341");

        const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
        });

        const data = await response.json();
        if (data.success) {
        setResult("Form Submitted Successfully");
        event.target.reset();
        } else {
        setResult("Error");
        }
    };

    return (
        <div id="contact" className='mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 pt-36 pb-20'>
            <div className='relative'>
                <h1 className='text-white text-5xl font-extralight text-center mb-20'>Get In Touch</h1>
                <img src={BgLine} className='absolute top-14 left-23/50 md:left-24/50 transform -translate-x-1/2 -translate-y-1/2 w-80' alt='topic-image' />
            </div>
            <div className='grid sm:grid-cols-1 md:grid-cols-2 gap-8'>
                <div>
                    <h1 className="text-white text-3xl relative">Talk to me
                        <span className='text-8xl absolute -top-12 left-36 text-amber-300'>,</span>
                    </h1>
                    <p className="text-white text-lg mt-10 mb-7 leading-7">
                        Feel free to send me a message on anything about Frontend Development, Web and UI/UX Designing, Wordpress Development or anything you believe that I can help to you from my knowladge.
                    </p>
                    <div className='flex text-white mb-5'>
                        <MailIcon /><p className='text-lg ml-3 leading-5'><a href="mailto:cmkumarathunga@gmail.com">cmkumarathunga@gmail.com</a></p> 
                    </div>
                    <div className='flex text-white mb-5'>
                        <Phone /><p className='text-lg ml-3 leading-5'>+9477 316 8324</p> 
                    </div>
                    <div className='flex text-white'>
                        <MapPin /><p className='text-lg ml-3 leading-5'>Sri Lanka</p> 
                    </div>
                </div>
                <div>
                    <div className='p-5 bg-cyan-800/10 rounded-2xl mt-5 md:mt-0'>
                        {/* <form onSubmit={onSubmit} ref={formRef}>
                            
                        </form> */}
                        <form onSubmit={onSubmit}>
      <input type="text" name="name" required/>
      <input type="email" name="email" required/>
      <textarea name="message" required></textarea>
      <button type="submit">Submit Form</button>
      <span>{result}</span>
    </form>
                        
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContactMe