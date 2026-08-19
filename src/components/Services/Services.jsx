import React, { useState } from 'react';

const Services = () => {
  const [toggleState, setToggleState] = useState(0);

  const toggleTab = (index) => {
    setToggleState(index);
  };

  return (
    <section className='container px-4 py-16' id='services'>
      <h2 className='text-center text-[36px] text-slate-100 font-bold' data-aos="fade-right" data-aos-duration="1200">Services</h2>
      <span className='block text-center text-[16px] mb-14 font-medium text-violet-400' data-aos="fade-left" data-aos-duration="1000">What I do</span>

      {/* Services Grid Container */}
      <div className='grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-center max-w-[968px] mx-auto'>

        {/* 1. Front-End Development Card */}
        <div className='relative border border-violet-500/25 transition duration-500 bg-white/5 backdrop-blur-sm p-8 rounded-lg hover:bg-white/8 hover:border-violet-500/50 hover:shadow-[0_0_40px_rgba(139,92,246,0.25)] flex flex-col justify-between'>
          <div>
            <i className="uil uil-arrow block text-[32px] text-violet-400 mb-4"></i>
            <h3 className='text-violet-400 font-semibold text-[20px] mb-4'>
              Front-End <br /> Development
            </h3>
          </div>

          <span className='text-violet-400 text-[15px] inline-flex items-center gap-x-1 cursor-pointer group mt-6'
            onClick={() => toggleTab(1)}>
            View More
            <i className='uil uil-arrow-right text-[17px] transition duration-300 group-hover:translate-x-[0.25rem]'></i>
          </span>
        </div>

        {/* 2. Back-End Development Card */}
        <div className='relative border border-cyan-500/25 transition duration-500 bg-white/5 backdrop-blur-sm p-8 rounded-lg hover:bg-white/8 hover:border-cyan-500/50 hover:shadow-[0_0_40px_rgba(6,182,212,0.25)] flex flex-col justify-between'>
          <div>
            <i className="uil uil-database block text-[32px] text-cyan-400 mb-4"></i>
            <h3 className='text-cyan-400 font-semibold text-[20px] mb-4'>
              Back-End <br /> Development
            </h3>
          </div>

          <span className='text-cyan-400 text-[15px] inline-flex items-center gap-x-1 cursor-pointer group mt-6'
            onClick={() => toggleTab(2)}>
            View More
            <i className='uil uil-arrow-right text-[17px] transition duration-300 group-hover:translate-x-[0.25rem]'></i>
          </span>
        </div>

        {/* 3. Full Stack Solutions Card */}
        <div className='relative border border-fuchsia-500/25 transition duration-500 bg-white/5 backdrop-blur-sm p-8 rounded-lg hover:bg-white/8 hover:border-fuchsia-500/50 hover:shadow-[0_0_40px_rgba(217,70,239,0.25)] flex flex-col justify-between'>
          <div>
            <i className="uil uil-web-grid block text-[32px] text-fuchsia-400 mb-4"></i>
            <h3 className='text-fuchsia-400 font-semibold text-[20px] mb-4'>
              Full Stack <br /> Solutions
            </h3>
          </div>

          <span className='text-fuchsia-400 text-[15px] inline-flex items-center gap-x-1 cursor-pointer group mt-6'
            onClick={() => toggleTab(3)}>
            View More
            <i className='uil uil-arrow-right text-[17px] transition duration-300 group-hover:translate-x-[0.25rem]'></i>
          </span>
        </div>

      </div>

      {/* ================= MODAL POPUPS ================= */}

      {/* Modal 1: Front-End */}
      <div className={`fixed inset-0 bg-black/60 z-[9999] flex justify-center items-center p-4 transition-all duration-300 ${toggleState === 1 ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
        <div className='w-full max-w-[500px] relative bg-[#1a0a3d] border border-violet-500/30 text-white p-8 rounded-[24px] backdrop-blur-md shadow-[0_0_60px_rgba(139,92,246,0.3)]'>
          <i onClick={() => toggleTab(0)} className='uil uil-times absolute top-6 right-6 text-[24px] text-white cursor-pointer hover:text-violet-400 transition-colors'></i>

          <h3 className='text-white font-semibold text-center text-[18px] sm:text-[20px] mb-4'>Front-End Development</h3>
          <p className='text-center text-[15px] sm:text-[16px] px-2 sm:px-6 mb-8 text-gray-300'>
            Involves creating the part of a web application that users interact with directly.
          </p>

          <ul className='grid gap-y-3'>
            <li className='flex items-center gap-x-2'>
              <i className='bx bxs-check-circle text-violet-400 text-[1.1rem]'></i>
              <p className='text-[14px] sm:text-[16px]'>I use Vue.js and React JS for building complex, interactive UIs.</p>
            </li>
            <li className='flex items-center gap-x-2'>
              <i className='bx bxs-check-circle text-violet-400 text-[1.1rem]'></i>
              <p className='text-[14px] sm:text-[16px]'>I style web applications to make pages visually appealing.</p>
            </li>
            <li className='flex items-center gap-x-2'>
              <i className='bx bxs-check-circle text-violet-400 text-[1.1rem]'></i>
              <p className='text-[14px] sm:text-[16px]'>I add component reactivity and state management with JavaScript.</p>
            </li>
            <li className='flex items-center gap-x-2'>
              <i className='bx bxs-check-circle text-violet-400 text-[1.1rem]'></i>
              <p className='text-[14px] sm:text-[16px]'>I use Tailwind CSS framework for modern and consistent design.</p>
            </li>
          </ul>
        </div>
      </div>

      {/* Modal 2: Back-End (Professional text format with PHP, Java, Laravel, Spring Boot, MySQL, PostgreSQL) */}
      <div className={`fixed inset-0 bg-black/60 z-[9999] flex justify-center items-center p-4 transition-all duration-300 ${toggleState === 2 ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
        <div className='w-full max-w-[500px] relative bg-[#0a1f2d] border border-cyan-500/30 text-white p-8 rounded-[24px] backdrop-blur-md shadow-[0_0_60px_rgba(6,182,212,0.3)]'>
          <i onClick={() => toggleTab(0)} className='uil uil-times absolute top-6 right-6 text-[24px] text-white cursor-pointer hover:text-cyan-400 transition-colors'></i>

          <h3 className='text-white font-semibold text-center text-[18px] sm:text-[20px] mb-4'>Back-End Development</h3>
          <p className='text-center text-[15px] sm:text-[16px] px-2 sm:px-6 mb-8 text-gray-300'>
            Involves building and maintaining robust server-side logic, APIs, and database architectures.
          </p>

          <ul className='grid gap-y-3'>
            <li className='flex items-center gap-x-2'>
              <i className='bx bxs-check-circle text-cyan-400 text-[1.1rem]'></i>
              <p className='text-[14px] sm:text-[16px]'>I build scalable server-side systems and enterprise apps using Java and PHP.</p>
            </li>
            <li className='flex items-center gap-x-2'>
              <i className='bx bxs-check-circle text-cyan-400 text-[1.1rem]'></i>
              <p className='text-[14px] sm:text-[16px]'>I develop high-performance web applications using Laravel and Spring Boot frameworks.</p>
            </li>
            <li className='flex items-center gap-x-2'>
              <i className='bx bxs-check-circle text-cyan-400 text-[1.1rem]'></i>
              <p className='text-[14px] sm:text-[16px]'>I design and manage secure relational databases using MySQL and PostgreSQL.</p>
            </li>
            <li className='flex items-center gap-x-2'>
              <i className='bx bxs-check-circle text-cyan-400 text-[1.1rem]'></i>
              <p className='text-[14px] sm:text-[16px]'>I create secure RESTful APIs to ensure smooth communication with the client side.</p>
            </li>
          </ul>
        </div>
      </div>

      {/* Modal 3: Full Stack */}
      <div className={`fixed inset-0 bg-black/60 z-[9999] flex justify-center items-center p-4 transition-all duration-300 ${toggleState === 3 ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
        <div className='w-full max-w-[500px] relative bg-[#220a2d] border border-fuchsia-500/30 text-white p-8 rounded-[24px] backdrop-blur-md shadow-[0_0_60px_rgba(217,70,239,0.3)]'>
          <i onClick={() => toggleTab(0)} className='uil uil-times absolute top-6 right-6 text-[24px] text-white cursor-pointer hover:text-fuchsia-400 transition-colors'></i>

          <h3 className='text-white font-bold text-center text-[18px] sm:text-[20px] mb-4'>Full Stack Development</h3>
          <p className='text-center text-[15px] sm:text-[16px] px-2 sm:px-6 mb-8 text-gray-300'>
            Involves working on both the front-end and back-end of web applications.
          </p>

          <ul className='grid gap-y-3'>
            <li className='flex items-center gap-x-2'>
              <i className='bx bxs-check-circle text-fuchsia-400 text-[1.1rem]'></i>
              <p className='text-[14px] sm:text-[16px]'>I implement interactive features and handle user inputs using Vue and React.</p>
            </li>
            <li className='flex items-center gap-x-2'>
              <i className='bx bxs-check-circle text-fuchsia-400 text-[1.1rem]'></i>
              <p className='text-[14px] sm:text-[16px]'>I use robust ORMs like Eloquent (Laravel) or JPA for database management.</p>
            </li>
            <li className='flex items-center gap-x-2'>
              <i className='bx bxs-check-circle text-fuchsia-400 text-[1.1rem]'></i>
              <p className='text-[14px] sm:text-[16px]'>I create powerful APIs to handle data exchange between server and client.</p>
            </li>
            <li className='flex items-center gap-x-2'>
              <i className='bx bxs-check-circle text-fuchsia-400 text-[1.1rem]'></i>
              <p className='text-[14px] sm:text-[16px]'>I connect the front-end seamlessly with back-end services.</p>
            </li>
          </ul>
        </div>
      </div>

    </section>
  );
};

export default Services;