import React from 'react';
import ErrorImg from '../../assets/error-404.png'
import { NavLink } from 'react-router';

const ErrorPage = () => {
    return (
        <div className='flex flex-col justify-center items-center text-center lg:mt-20 md:mt-15 mt-10'>
            <img className='px-10' src={ErrorImg} alt="" />

            <h1 className='font-semibold lg:text-5xl text-4xl  mt-10  text-[#001931]'>Oops, page not found!</h1>

            <p className='text-[#627382] lg:text-xl text-lg my-4'  >The page you are looking for is not available.</p>

            <NavLink to='/'>
                <button className='btn px-10 btn-primary bg-gradient-to-r from-[#632EE3] to-[#9F62F2] border-0'>Go Back!</button>
            </NavLink>
        </div>
    );
};

export default ErrorPage;