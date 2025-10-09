import React from 'react';
import logoImg from '../../assets/logo.png'
import gitHubImg from '../../assets/Vector.png'
import { Link } from 'react-router';

const Navbar = () => {

    const links = <>
        <Link to='/'><li className='mx-2'>Home</li></Link>
        <Link to='/Apps'><li className='mx-2'>Apps</li></Link>
        <li className='mx-2'>Installation</li>
    </>
    return (
        
            <div className="navbar bg-base-100 shadow-sm lg:px-[80px] md:px-3 sm:px-1">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>

                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                                {links}
                        </ul>

                    </div>
                    <img src={logoImg} className='w-10 h-10' alt="" />
                    <a className="ml-2  font-bold bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">HERO.IO</a>

                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 font-medium">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end">
                    <a className="btn btn-primary bg-gradient-to-r from-[#632EE3] to-[#9F62F2] border-0"><img src={gitHubImg} alt="" />Contribute</a>
                </div>
            </div>
    
    );
};

export default Navbar;