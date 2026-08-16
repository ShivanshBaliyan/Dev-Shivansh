import React from 'react'
import Card from './Card'
import HeadingSubheading from './HeadingSubheading'

const Creative = () => {
  return (
    <div>

      <HeadingSubheading heading={'My Leadership Playground'} subheading={'When I’m not coding or solving problems, I love diving into organising events like society events, hackathon, and technical events.'} />

      <div className='grid grid-cols-2 gap-5 md:gap-9'>
        <Card src={'/imagepng/creative/1.png'} title={'Geek Room ADGIPS'} link={'/creative/200'} />
        <Card src={'/imagepng/creative/3.png'} title={'Code Veda (24 hour Hackathon)'} link={'/creative/202'} />
        <Card src={'/imagepng/creative/2.png'} title={'Technorax Tech Fest'} link={'/creative/201'} />
      </div>
    </div>
  )
}

export default Creative