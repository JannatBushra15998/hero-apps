import React from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const RatingsChart = ({ratings}) => {

     const sortedRatings = [...ratings]
        .sort((a, b) => parseInt(a.name) - parseInt(b.name))
        .reverse();


    return (
        <div className='w-full lg:h-100 md:h-90 h-70 mt-10'>
            <h3 className='font-semibold text-2xl text-[#001931]'>Ratings</h3>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                data={sortedRatings}
                layout="vertical"
                margin={{ top: 30, right: 0, left: 0, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3"/>
                    <XAxis type="number"/>
                    <YAxis dataKey="name" type="category"/>
                    <Tooltip formatter={(value) => new Intl.NumberFormat().format(value)} />
                        <Bar dataKey="count" fill="#FF8811"/>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default RatingsChart;