import React from 'react';
import AppErrorImg from '../../assets/App-Error.png'
import { NavLink } from 'react-router';

const AppNotFound = () => {
    return (
        <div className='flex flex-col justify-center items-center text-center lg:mt-20 md:mt-15 mt-10'>
            <img className='px-10' src={AppErrorImg} alt="" />

            <h1 className='font-semibold lg:text-5xl text-4xl mt-10  text-[#001931]'>OPPS!! APP NOT FOUND</h1>

            <p className='text-[#627382] lg:text-xl text-lg my-4'  >The App you are requesting is not found on our system.  please try another apps</p>

            <NavLink to='/'>
                <button className='btn px-10 btn-primary bg-gradient-to-r from-[#632EE3] to-[#9F62F2] border-0'>Go Back!</button>
            </NavLink>
        </div>
    );
};

export default AppNotFound;