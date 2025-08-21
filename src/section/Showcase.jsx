import React, { useRef } from 'react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const Showcase = () => {

    const sectionref=useRef(null);
    const project1=useRef(null);
     const project2=useRef(null);
      const project3=useRef(null);


    

      useGSAP(()=>{
        
      const projects=[project1.current,project2.current,project3.current];
        projects.forEach((card,idx) => {
        gsap.fromTo(
            card,{
                y:50,opacity:0
            },
            {
                y:0,
                opacity:1,
                duration:1,
                delay:0.3*(idx+1),
                scrollTrigger:{
                    trigger:card,
                    start:'top bottom-=100'
                }
            }
        )
        
    });
            gsap.fromTo(sectionref.current,
                {opacity:0},
            {opacity:1,duration:1.5})
      },[]);
  return (
    <section id='work' ref={sectionref} className='app-showcase'>
        <div className='w-full'>
        <div className='showcaselayout'>
            {/* left */}
        <div ref={project1} className='first-project-wrapper'>
            <div className='image-wrapper'>
                <img src='/images/project1.png'/>
            </div>
            <div className='text-content'>
                <h2>AI-Powered Multi-Language Code Debugger for Faster Error Detection and Fixes</h2>
                <p className='text-white-50  md:text-xl'>
        Developed using React.js, Tailwind CSS, JavaScript, and Vite, integrated with AI for real-time syntax highlighting, error detection, and automated debugging across multiple programming languages.
                </p>
            </div>

        </div>
        {/* right */}
        <div className='project-list-wrapper overflow-hidden'>
         <div ref={project2} className='project'>
        <div className='image-wrapper bg-[#ffefdb]'>
            <img src='/images/project2.png'/>
        </div>
        <h2>Focus On Today – Daily Goals Tracker with Confetti Motivation</h2>
        </div>
        <div ref={project3} className='project'>
        <div className='image-wrapper bg-[#ffe7b]'>
            <img src='/images/project3.png'/>
        </div>
        <h2>AI-Powered Movie Recommendation Platform</h2>
        </div>
        </div> 
      
        </div>
        </div>
    </section>
  )
}

export default Showcase