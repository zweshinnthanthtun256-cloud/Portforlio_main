import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import profileImg from '../../assets/Linkedin1.png'
import './home.css';

export default function Home() {

  const animatedText = useRef(null);

  useEffect(() => {
    const typed = new Typed(animatedText.current, {
      strings: ['Frontend Developer', 'Backend Developer', 'Fullstack Developer'],
      typeSpeed: 80,
      backSpeed: 70,
      backDelay: 1000,
      loop: true,
      showCursor: false,
    });

    return () => {
      typed.destroy();
    };

  }, []);



  return (
    <section id='home' className='flex flex-col lg:flex-row justify-around items-center container xl:pt-8 px-6 md:px-12 lg:px-[80px]'>
      <div className='text-center lg:text-left'>
        <h3 className='flex items-center justify-center lg:justify-start gap-1 text-2xl lg:text-[32px] font-[700] mb-2 text-slate-200'
          data-aos="fade-right" data-aos-duration="1500">
          Hey There! <span className='wave'>👋</span>
        </h3>
        <h1 className='text-4xl lg:text-[56px] font-[700] leading-tight lg:leading-[60px] text-white'
          data-aos="fade-up" data-aos-duration="1500">
          Zwe Shin Thant Htun
        </h1>
        <h3 className='text-xl sm:text-2xl lg:text-[32px] font-[700] mb-5 mt-3 lg:mb-[20px] text-slate-200'
          data-aos="fade-up" data-aos-duration="1500">
          And, I am a <span className='text-violet-400' ref={animatedText}>Fullstack Developer</span>
        </h3>
        <p className='text-base lg:text-[20px] leading-8 text-slate-400' data-aos="fade-up" data-aos-duration="1800" data-aos-delay="200">
          With a passion for creating user-friendly and dynamic web applications,
          <br className='hidden lg:block' />I specialize in both <span className='font-bold text-slate-200'>front-end</span> and <span className='font-bold text-slate-200'>back-end</span> development.
          {/* Lorem ipsum dolor, sit amet consectetur adipisicing elit. Atque quo neque esse consectetur itaque facilis vel est harum obcaecati. */}
        </p>
        <div className='flex justify-center lg:justify-start gap-5 mt-6 mb-8 text-xl lg:text-[26px]' data-aos="fade-left" data-aos-duration="1500">
          <ul className="wrapper">
            <li className="icon facebook">
              <span className="tooltip">Facebook</span>
              <span><a href='https://www.facebook.com/aungkhantkyaw1505' target='_blank' rel='noreferrer'><i className="uil uil-facebook-f"></i></a></span>
            </li>
            <li className="icon linkedin">
              <span className="tooltip">Linkedin</span>
              <span><a href='https://www.linkedin.com/in/zwe-shin-thant-htun-4937662aa/' target='_blank' rel='noreferrer'><i className="uil uil-linkedin"></i></a></span>
            </li>
            {/* <li className="icon instagram">
                  <span className="tooltip">Instagram</span>
                  <span><i className="uil uil-instagram"></i></span>
                </li> */}
            <li className="icon github">
              <span className="tooltip">Github</span>
              <span><a href='https://github.com/zweshinnthanthtun256-cloud' target='_blank' rel='noreferrer'><i className="uil uil-github"></i></a></span>
            </li>
            {/* <li className="icon youtube">
                  <span className="tooltip">Youtube</span>
                  <span><i className="uil uil-youtube"></i></span>
                </li> */}
          </ul>
        </div>



      </div>

      <div className='mt-8 lg:mt-0'>
        <img className='profile-glow w-[80vw] md:w-[60vw] lg:w-[30vw] mx-auto lg:mx-0 rounded-lg' src={profileImg} alt='profile image' />
      </div>
    </section>
  )
}
