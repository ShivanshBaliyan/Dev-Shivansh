import React from 'react'
import HeadingSubheading from './HeadingSubheading'

const Skills = () => {
  return (
    <div>

      <HeadingSubheading heading={'SKILLS & TOOLS'} subheading={'Here’s what I work with every day.'}/>

      <div className='grid grid-cols-6 gap-2 lg:gap-9 pt-5'>
        <img data-cursor="3" src='/imagepng/skills/1.png' className="flex items-center rounded-2xl text-white" alt='HTML' />
        <img data-cursor="3" src='/imagepng/skills/2.png' className="flex items-center rounded-2xl text-white" alt='HTML' />
        <img data-cursor="3" src='/imagepng/skills/3.png' className="flex items-center rounded-2xl text-white" alt='HTML' />
        <img data-cursor="3" src='/imagepng/skills/4.png' className="flex items-center rounded-2xl text-white" alt='HTML' />
        <img data-cursor="3" src='/imagepng/skills/5.png' className="flex items-center rounded-2xl text-white" alt='HTML' />
        <img data-cursor="3" src='/imagepng/skills/6.png' className="flex items-center rounded-2xl text-white" alt='HTML' />
        <img data-cursor="3" src='/imagepng/skills/7.png' className="flex items-center rounded-2xl text-white" alt='HTML' />
        <img data-cursor="3" src='/imagepng/skills/8.png' className="flex items-center rounded-2xl text-white" alt='HTML' />
        <img data-cursor="3" src='/imagepng/skills/9.png' className="flex items-center rounded-2xl text-white" alt='HTML' />
        <img data-cursor="3" src='/imagepng/skills/10.png' className="flex items-center rounded-2xl text-white" alt='HTML' />
        <img data-cursor="3" src='/imagepng/skills/11.png' className="flex items-center rounded-2xl text-white" alt='HTML' />
        <img data-cursor="3" src='/imagepng/skills/12.png' className="flex items-center rounded-2xl text-white" alt='HTML' />
        <img data-cursor="3" src='/imagepng/skills/13.png' className="flex items-center rounded-2xl text-white" alt='HTML' />
        <img data-cursor="3" src='/imagepng/skills/14.png' className="flex items-center rounded-2xl text-white" alt='HTML' />

      </div>
    </div>
  )
}

export default Skills