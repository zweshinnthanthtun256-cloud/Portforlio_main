import React, { useState } from 'react';
import wytu from '../../assets/wytu.png';
import udemy from '../../assets/gti.jpg';
import ohmyhome from '../../assets/ayalogo.png';
import upwork from '../../assets/upwork.jpg';

const Qualification = () => {

  const [toggleState, setToggleState] = useState(1);

  const toggleTab = (index) => {
    setToggleState(index);
  }

  return (
    <section id='qualification' className='overflow-x-hidden pt-6'>
      <h2 className='text-center text-[36px] text-slate-100 font-bold' data-aos="fade-right" data-aos-duration="1300" data-aos-delay="200">Qualification</h2>
      <span className='block text-center text-[16px] mb-12 font-medium text-violet-400' data-aos="fade-left" data-aos-duration="1000">My personal journey</span>

      <div className='max-w-[768px] mx-auto'>
        <div className='flex justify-center mb-8'>
          <div className={toggleState === 1 ? `text-[20px] font-bold
            my-0 mx-4 cursor-pointer text-violet-400 transition duration-[400ms] ease-in
            inline-flex items-center`
            : `text-[20px] font-medium text-slate-500
            my-0 mx-4 cursor-pointer transition duration-[400ms] ease-in
            inline-flex items-center`}
            onClick={() => toggleTab(1)} >
            <i className="uil uil-graduation-cap
              text-[28px] mr-1"></i>
            Education
          </div>

          <div className={toggleState === 2 ? `text-[20px] font-bold
            my-0 mx-4 cursor-pointer text-cyan-400 transition duration-[400ms] ease-in
            inline-flex items-center`
            : `text-[20px] font-medium text-slate-500
            my-0 mx-4 cursor-pointer transition duration-[400ms] ease-in
            inline-flex items-center`}
            onClick={() => toggleTab(2)}
          >
            <i className="uil uil-briefcase-alt
               text-[28px] mr-1"></i>
            Experience
          </div>
        </div>

        <div className='qualification__sections grid grid-cols-[initial] md:grid-cols-[0.5fr] justify-center'>
          <div className={toggleState === 1 ? 'block' : 'hidden'}>
            <div className='qualification__data grid grid-cols-[1fr_max-content_1fr] gap-x-2 sm:gap-x-6 mb-2 sm:mb-0'>

              <div className='relative' data-aos="fade-right" data-aos-duration="1200">
                <h3 className='text-[16px] text-slate-200 font-semibold'>GTI INSEIN</h3>
                <span className='inline-block text-[14px] mb-4'>Diploma Course(IT)</span>
                <div className='text-[14px]'>
                  <i className="uil uil-calendar-alt mr-2"></i>
                  2022 - 2025
                </div>

                <img src={udemy} alt="GTI Logo" className="hidden sm:block absolute -left-[170px] top-[40px] transform -translate-y-[50%]" />
              </div>

              <div>
                <span className='qualification__rounder
                  inline-block w-[13px] h-[13px] bg-violet-500 rounded-[50%]'></span>
                <span className='qualification__line
                  block w-[1px] h-full bg-violet-500/40 translate-x-[6px] -translate-y-[7px]'></span>
              </div>
            </div>

            <div className='qualification__data grid grid-cols-[1fr_max-content_1fr] gap-x-2 sm:gap-x-6 mb-2 sm:mb-0'>
              <div></div>

              <div>
                <span className='qualification__rounder
                  inline-block w-[13px] h-[13px] bg-violet-500 rounded-[50%]'></span>
                <span className='qualification__line
                  block w-[1px] h-full bg-violet-500/40 translate-x-[6px] -translate-y-[7px]'></span>
              </div>

              <div className='relative' data-aos="fade-left" data-aos-delay="50" data-aos-duration="1300">
                <h3 className='text-slate-200 text-[16px] font-semibold'>West Yangon Technological University</h3>
                <span className='inline-block text-[14px] mb-4'>Computer Science · Fourth Year</span>
                <div className='text-[14px]'>
                  <i className='uil uil-calendar-alt mr-2'></i>
                  2022 - Present
                </div>

                <img src={wytu} alt="West Yangon Technological University logo" className="hidden sm:block absolute -right-[135px] top-[45px] transform -translate-y-[50%]" />
              </div>

            </div>

            {/* <div className='qualification__data grid grid-cols-[1fr_max-content_1fr] gap-x-2 sm:gap-x-6 mb-2 sm:mb-0'>
              <div className='relative' data-aos="fade-right" data-aos-delay="100" data-aos-duration="1400">
                <h3 className='text-gray-800 text-[16px] font-semibold'>Level 4 HND</h3>
                <span className='inline-block text-[14px] mb-4'>Lithan - EduClassS</span>
                <div className='text-[14px]'>
                  <i className='uil uil-calendar-alt mr-2'></i>
                  2023 - 2024
                </div>

                <img src={lithan} alt="Lithan Logo" className="hidden sm:block absolute -left-[170px] top-[45px] transform -translate-y-[50%]" />
              </div>

              <div>
                <span className='qualification__rounder
                  inline-block w-[13px] h-[13px] bg-violet-500 rounded-[50%]'></span>
                <span className='qualification__line
                  block w-[1px] h-full bg-violet-500/40 translate-x-[6px] -translate-y-[7px]'></span>
              </div>
            </div>

            <div className='qualification__data grid grid-cols-[1fr_max-content_1fr] gap-x-2 sm:gap-x-6'>
              <div></div>

              <div>
                <span className='qualification__rounder
                  inline-block w-[13px] h-[13px] bg-violet-500 rounded-[50%]'></span>
                <span className='qualification__line
                  block w-[1px] h-full bg-violet-500/40 translate-x-[6px] -translate-y-[7px]'></span>
              </div>

              <div className='relative' data-aos="fade-left" data-aos-delay="150" data-aos-duration="1500">
                <h3 className='text-gray-800 text-[16px] font-semibold'>Level 5 HND</h3>
                <span className='inline-block text-[14px] mb-4'>Lithan - EduClassS</span>
                <div className='text-[14px]'>
                  <i className='uil uil-calendar-alt mr-2'></i>
                  2024 - 2025
                </div>

                <img src={lithan} alt="Lithan Logo" className="hidden sm:block absolute -right-[135px] top-[45px] transform -translate-y-[50%]" />
              </div>

            </div> */}
          </div>

          <div className={toggleState === 2 ? 'block' : 'hidden'}>

            <div className='qualification__data grid grid-cols-[1fr_max-content_1fr] gap-x-2 sm:gap-x-6 mb-2 sm:mb-0'>

              <div className='relative'>
                <h3 className='text-gray-800 text-[16px] font-semibold'>Web Development</h3>
                <span className='inline-block text-[14px] mb-4'>Internship</span>
                <div className='text-[14px]'>
                  <i className='uil uil-calendar-alt mr-2'></i>
                  July 2025 - Sep 2025
                </div>

                <img src={ohmyhome} alt="OhMyHome Logo" className="hidden sm:block absolute -left-[175px] top-[45px] transform -translate-y-[50%] w-[161px] h-[115px] object-contain" />
              </div>

              <div>
                <span className='qualification__rounder
                  inline-block w-[13px] h-[13px] bg-violet-500 rounded-[50%]'></span>
                <span className='qualification__line
                  block w-[1px] h-full bg-violet-500/40 translate-x-[6px] -translate-y-[7px]'></span>
              </div>
            </div>

            <div className='qualification__data grid grid-cols-[1fr_max-content_1fr] gap-x-2 sm:gap-x-6 mb-3 sm:mb-0'>
              <div></div>

              <div>
                <span className='qualification__rounder
                  inline-block w-[13px] h-[13px] bg-violet-500 rounded-[50%]'></span>
                <span className='qualification__line
                  block w-[1px] h-full bg-violet-500/40 translate-x-[6px] -translate-y-[7px]'></span>
              </div>

              <div className='relative'>
                <h3 className='text-gray-800 text-[16px] font-semibold'>Web Development</h3>
                <span className='inline-block text-[14px] mb-4'>Contract</span>
                <div className='text-[14px]'>
                  <i className='uil uil-calendar-alt mr-2'></i>
                  Oct 2025 - Present
                </div>

                <img src={ohmyhome} alt="OhMyHome Logo" className="hidden sm:block absolute -right-[155px] top-[45px] transform -translate-y-[50%] w-[161px] h-[115px] object-contain" />
              </div>

            </div>

            {/* <div className='qualification__data grid grid-cols-[1fr_max-content_1fr] gap-x-2 sm:gap-x-6'>
                
                <div className='relative'>
                  <h3 className='text-gray-800 text-[16px] font-semibold'>Full Stack Developer</h3>
                  <span className='inline-block text-[14px] mb-4'>Freelancer</span>
                  <div className='text-[14px]'>
                    <i className='uil uil-calendar-alt mr-2'></i>
                    2024 - Present
                  </div>

                  <img src={upwork} alt="Lithan Logo" className="hidden sm:block absolute -left-[175px] top-[45px] transform -translate-y-[50%] w-[161px] h-[115px] object-cover" />
                </div>

                <div>
                  <span className='qualification__rounder
                  inline-block w-[13px] h-[13px] bg-violet-500 rounded-[50%]'></span>
                  <span className='qualification__line
                  block w-[1px] h-full bg-violet-500/40 translate-x-[6px] -translate-y-[7px]'></span>
                </div>
              </div> */}

          </div>
        </div>
      </div>
    </section>
  )
}

export default Qualification
