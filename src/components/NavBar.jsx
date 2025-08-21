import React, { useEffect, useState } from 'react'
import { navLinks } from '../constants'

const NavBar = () => {
    const [scroll,setscroll]=useState(false);
    useEffect(()=>{
        const handlescroll=()=>{
            const isScrolled=window.scrollY>10;
            setscroll(true);
        }
        window.addEventListener('scroll',handlescroll);

        return ()=>window.removeEventListener('scroll',handlescroll);
    },[]);
  return (
    <header className={`navbar ${scroll?'scrolled':'not-scrolled'}`}>
        <div className='inner'>
            <a className='logo' href='#hero'>
        Shivam Pandey
            </a>
            <nav className='desktop'>
            <ul>
                {navLinks.map(({link,name})=>(
                    <li key={name} className='group'>
                        <a href={link}>
                            <span>{name}</span>
                            <span className='underline'/>
                        </a>

                    </li>
                ))}
            </ul>
            </nav>
            <a href='#contact' className='contact-btn group'>
        <div className='inner'>
        <span>Contact me</span>
        </div>
            </a>
        </div>

    </header>
  )
}

export default NavBar