import React from 'react'

export const Info = () => {
  return (
    <div className='grid grid-cols-2 md:grid-cols-[repeat(3,_140px)] gap-2 mb-8'>
      <div className='bg-white/5 backdrop-blur-sm border border-violet-500/20
      rounded-xl py-4 px-5 text-center transition duration-[300ms] ease-[ease] cursor-pointer
      hover:bg-violet-500/10 hover:shadow-[0_0_20px_rgba(139,92,246,0.25)] hover:border-violet-500/40'>
        <i className='bx bxs-award text-[24px] text-amber-500 mb-2'></i>
        <h3 className='text-[14px] font-bold text-slate-200'>Experience</h3>
        <span className='text-[13px] text-slate-400'>1+ Years</span>
      </div>

      <div className='bg-white/5 backdrop-blur-sm border border-cyan-500/20
      rounded-xl py-4 px-5 text-center transition duration-[300ms] ease-[ease] cursor-pointer
      hover:bg-cyan-500/10 hover:shadow-[0_0_20px_rgba(6,182,212,0.25)] hover:border-cyan-500/40 '>
        <i className='bx bxs-briefcase-alt text-[24px] text-rose-800 mb-2'></i>
        <h3 className='text-[14px] font-bold text-slate-200'>Completed</h3>
        <span className='text-[13px] text-slate-400'>3+ Projects</span>
      </div>

      <div className='bg-white/5 backdrop-blur-sm border border-emerald-500/20
      rounded-xl py-4 px-5 text-center transition duration-[300ms] ease-[ease] cursor-pointer
      hover:bg-emerald-500/10 hover:shadow-[0_0_20px_rgba(16,185,129,0.25)] hover:border-emerald-500/40'>
        <i className='bx bx-desktop text-[24px] text-teal-800 mb-2'></i>

        <h3 className='text-[14px] font-bold text-slate-200'>Available</h3>
        <span className='text-[13px] text-slate-400'>Online 24/7</span>
      </div>
    </div>
  )
}
