import Image from 'next/image'
import React from 'react'
import Card from './Card'
import HeadingSubheading from './HeadingSubheading'

const Projects = () => {
    return (
        <div>
            <HeadingSubheading heading={'PROJECTS'} subheading={'These are the projects I’ve poured my time and passion into, combining code and creativity to create something meaningful.'} />
            <div className='grid grid-cols-2 gap-5 md:gap-9'>

                <Card src={'/imagepng/projects/QuickTale.png'} title={'QuickTale'} desc={'Full-Stack Story & Blogging Platform'} link={'/projects/105'} />
                <Card src={'/imagepng/projects/Nexus.png'} title={'Nexus'} desc={'Full-Stack Social Discussion Platform'} link={'/projects/100'}/>
                <Card src={'/imagepng/projects/WebChat.png'} title={'WebChat'} desc={'Real-Time Messaging Platform'} link={'/projects/101'} />
                <Card src={'/imagepng/projects/InfoFetch_AI.png'} title={'InfoFetch AI'} desc={'AI-Powered Cricket Assistant'} link={'/projects/102'} />
                <Card src={'/imagepng/projects/PdfChatbot.png'} title={'Internal PDF Chatbot'} desc={'AI-Powered Document Retrieval for DRDO'} link={'/projects/103'} />
            </div>
        </div>
    )
}

export default Projects