import React from 'react'
import { FaJava, FaLaravel } from 'react-icons/fa'
import { SiSpringboot, SiPostgresql, SiMysql, SiPhp } from 'react-icons/si'

export const Backend = () => {
  return (
    <div className='bg-white/5 backdrop-blur-sm border border-violet-500/20
    py-8 px-8 md:px-16 rounded-[20px] transition duration-[200ms] ease-[ease]
    hover:bg-white/8 hover:shadow-[0_0_30px_rgba(139,92,246,0.2)] hover:border-violet-500/40 hover:scale-105'>
      <h3 className='text-[22px] font-semibold text-center mb-6 text-slate-100'>Backend Development</h3>

      <div className='flex justify-center sm:gap-x-16
      gap-x-10'>
        <div className='grid items-start gap-y-6'>
          <div className='flex gap-x-2'>
            <i className='bx bxs-badge-check text-[16px] text-violet-400'></i>

            <div className='flex-1'>
              <h3 className='sm:text-[18px] leading-[18px] font-medium
              text-[16px]'>Java</h3>
              <span className='text-[14px] sm:text-[16px]'>Intermediate</span>
            </div>

            <FaJava className='hidden sm:block ml-3' size="2em" color="#007396" />
          </div>

          <div className='flex gap-x-2'>
            <i className='bx bxs-badge-check text-[16px] text-violet-400'></i>

            <div className='flex-1'>
              <h3 className='sm:text-[18px] leading-[18px] font-semibold
              text-[16px]'>Laravel</h3>
              <span className='text-[14px] sm:text-[16px]'>Advanced</span>
            </div>

            <FaLaravel className='hidden sm:block ml-3' size="2em" color="#f51515ff" />
          </div>

          <div className='flex gap-x-2'>
            <i className='bx bxs-badge-check text-[16px] text-violet-400'></i>

            <div className='flex-1'>
              <h3 className='sm:text-[18px] leading-[18px] font-semibold
              text-[16px]'>PHP</h3>
              <span className='text-[14px] sm:text-[16px]'>Intermediate</span>
            </div>

            <SiPhp className='hidden sm:block ml-3' size="2em" color="#3178C6" />
          </div>
        </div>

        <div className='grid items-start gap-y-6'>

          <div className='flex gap-x-2'>
            <i className='bx bxs-badge-check text-[16px] text-violet-400'></i>

            <div>
              <h3 className='sm:text-[18px] leading-[18px] font-semibold
              text-[16px]'>Spring Boot</h3>
              <span className='text-[14px] sm:text-[16px]'>Intermediate</span>
            </div>

            <SiSpringboot className='hidden sm:block ml-3' size="2em" color="#56e95dff" />
          </div>

          <div className='flex gap-x-2'>
            <i className='bx bxs-badge-check text-[16px] text-violet-400'></i>

            <div>
              <h3 className='sm:text-[18px] leading-[18px] font-semibold
              text-[16px]'>MySQL</h3>
              <span className='text-[14px] sm:text-[16px]'>Intermediate</span>
            </div>

            <SiMysql className='hidden sm:block ml-3' size="2em" color="#10c9f3ff" />
          </div>

          <div className='flex gap-x-2'>
            <i className='bx bxs-badge-check text-[16px] text-violet-400'></i>

            <div>
              <h3 className='sm:text-[18px] leading-[18px] font-semibold
              text-[16px]'>PostgreSql</h3>
              <span className='text-[14px] sm:text-[16px]'>Intermediate</span>
            </div>

            <SiPostgresql className='hidden sm:block ml-3' size="2em" color="#00b7ffff" />
          </div>

        </div>
      </div>
    </div>
  )
}
