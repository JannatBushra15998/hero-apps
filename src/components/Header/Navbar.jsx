import React from 'react';
import logoImg from '../../assets/logo.png'
import gitHubImg from '../../assets/Vector.png'
import { NavLink } from 'react-router-dom';

const Navbar = () => {

    const linkClass = ({ isActive }) =>
        `mx-2 ${isActive ? 'text-purple-600 font-bold underline underline-offset-2' : ''}`;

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
                        <li>
                            <NavLink to="/" className={linkClass}>Home</NavLink>
                        </li>
                        <li>
                            <NavLink to="/Apps" className={linkClass}>
                                Apps
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/installation" className={linkClass}>
                                Installation
                            </NavLink>
                        </li>
                    </ul>

                </div>
                <img src={logoImg} className='w-10 h-10' alt="" />
                <NavLink
                    to="/"
                    className="ml-2 font-bold bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent"
                >HERO.IO
                </NavLink>

            </div>
            <div className="navbar-center hidden lg:flex">

                <ul className="menu menu-horizontal px-1 font-medium">
                    <li>
                        <NavLink to="/" className={linkClass}>
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/Apps" className={linkClass}>
                            Apps
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/installation" className={linkClass}>
                            Installation
                        </NavLink>
                    </li>
                </ul>
            </div>
            <div className="navbar-end">
                <a href='https://github.com/JannatBushra15998' className="btn btn-primary bg-gradient-to-r from-[#632EE3] to-[#9F62F2] border-0"><img src={gitHubImg} alt="" />Contribute</a>
            </div>
        </div>

    );
};

export default Navbar;