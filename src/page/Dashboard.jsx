

import React from 'react'
import ReactApexChart from 'react-apexcharts'
import { LuUserRound } from "react-icons/lu";
import { LuUsers } from "react-icons/lu";
import { AiOutlineProduct } from "react-icons/ai";

const Dashboard = () => {
    const [state, setState] = React.useState({
        series: [
        {
            name: 'Net Profit',
            data: [44, 55, 57, 56, 61, 58, 63, 60, 66],
        },
        {
            name: 'Revenue',
            data: [76, 85, 101, 98, 87, 105, 91, 114, 94],
        },
        {
            name: 'Free Cash Flow',
            data: [35, 41, 36, 26, 45, 48, 52, 53, 41],
        },
        ],
        options: {
        chart: {
            type: 'bar',
            height: 350,
        },
        plotOptions: {
            bar: {
            horizontal: false,
            columnWidth: '55%',
            borderRadius: 5,
            borderRadiusApplication: 'end',
            },
        },
        dataLabels: {
            enabled: false,
        },
        stroke: {
            show: true,
            width: 2,
            colors: ['transparent'],
        },
        xaxis: {
            categories: [
            'Feb',
            'Mar',
            'Apr',
            'May',
            'Jun',
            'Jul',
            'Aug',
            'Sep',
            'Oct',
            ],
        },
        yaxis: {
            title: {
            text: '$ (thousands)',
            },
        },
        fill: {
            opacity: 1,
        },
        tooltip: {
            y: {
            formatter: function (val) {
                return '$ ' + val + ' thousands'
            },
            },
        },
        },
    })

    return (
        <div className='space-y-8 mt-2'>

            <div className='font-medium text-2xl'>Dashboard View</div>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>

                <div className='w-full p-8 border-1 border-l-8 border-l-blue-500/50 border-black/10 shadow-sm rounded-xl'>
                    <div className='flex items-center justify-between'>
                        <p className='font-medium text-lg text-black/50'>
                            USER
                        </p>
                        <p className='text-2xl bg-black/5 p-2 rounded-sm shadow-sm'>
                            <LuUserRound />
                        </p>
                    </div>
                    <div>
                        <p className='text-2xl font-medium text-red-500'>1</p>
                    </div>
                </div>

                <div className='w-full p-8 border-1 border-l-8 border-l-red-500/50 border-black/10 shadow-sm rounded-xl'>
                    <div className='flex items-center justify-between'>
                        <p className='font-medium text-lg text-black/50'>
                            PRODUCT
                        </p>
                        <p className='text-2xl bg-black/5 p-2 rounded-sm shadow-sm'>
                            <AiOutlineProduct />
                        </p>
                    </div>
                    <div>
                        <p className='text-2xl font-medium text-red-500'>1</p>
                    </div>
                </div>

                <div className='w-full p-8 border-1 border-l-8 border-l-green-500/50 border-black/10 shadow-sm rounded-xl'>
                    <div className='flex items-center justify-between'>
                        <p className='font-medium text-lg text-black/50'>
                            MEMBER
                        </p>
                        <p className='text-2xl bg-black/5 p-2 rounded-sm shadow-sm'>
                            <LuUsers />
                        </p>
                    </div>
                    <div>
                        <p className='text-2xl font-medium text-red-500'>1</p>
                    </div>
                </div>

            </div>

            <div id="chart">
                <ReactApexChart
                    options={state.options}
                    series={state.series}
                    type="bar"
                    height={350}
                />
            </div>
        </div>
    )
}

export default Dashboard
