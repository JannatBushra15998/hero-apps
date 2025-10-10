import React from 'react';
import { FiDownload } from "react-icons/fi";
import { IoStar } from "react-icons/io5";
import { Link } from 'react-router-dom';


const AllApp = ({perApp}) => {

    const{title, downloads, ratingAvg, image, id}=perApp

    return (

        <Link to={`/appDetails/${id}`}>
             <div className="card w-full rounded-sm bg-base-100  shadow-md ">
                            <figure>
                                <img className=' px-2 pt-4 rounded-lg w-full lg:h-[330px] md:h-[220px] h-[150px]'
                                    src={image}
                                    alt="Shoes" />
                            </figure>
                            <div className="card-body !py-2 px-2">
                                <h2 className="card-title lg:text-xl md:text-lg text-sm my-1 whitespace-nowrap overflow-hidden  ">
                                    {title}</h2>
                        
                                <div className="card-actions justify-between font-medium mb-1">
                                    <div className="text-[#00D390] btn btn-sm bg-[#F1F5E8] border-0"><FiDownload />{downloads}</div>
                                    <div className="text-[#FF8811] btn btn-sm bg-[#FFF0E1] border-0 flex justify-center items-center"><IoStar />{ratingAvg}</div>
                                </div>
                            </div>
                        </div>
        </Link>
        
        
    );
};

export default AllApp;