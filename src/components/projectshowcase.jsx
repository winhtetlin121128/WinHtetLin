
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import Navbar from '../components/navbar.jsx';
const Menutag = ["#All", "#Finished", "#Ongoing", "#Plan"];
import WorkData from '../assets/data/work.json';
import ImageData from '../assets/connector.js';


export default function ProjectShowcase({ProjectShowcasehome}) {

    const [active, setActive] = useState("#All");
    const Navigate = useNavigate();

    const filterData = WorkData.filter((data) => {
        if(active === "#All") 
            return true;

        return data.process === active.replace("#", "");
    })

    return (
        <div className='w-full h-full flex flex-col items-center'>
            {/* <nav className='w-full h-25 flex justify-center sticky z-50 top-0'>
                <Navbar />
            </nav> */}
            <div ref={ProjectShowcasehome} className='w-full lg:w-320 p-3 pb-30 pt-20'>
                <header className='w-full lg:w-320 lg:pl-30'>
                    <span onClick={() => Navigate("/")} className='font-[Inter] text-[#000000]/60 text-[15px] cursor-pointer hover:text-[#000000]/100'>back to home</span>
                    <h3 className='font-[Inter] font-bold text-[20px] lg:text-[30px] mt-5 text-[#000000]/70'>Projects</h3>
                    <p className='font-[Valley] text-[#000000]/60 text-[13px] lg:text-[15px] w-120'>Real things I've shipped, and a few things I built just because the problem wouldn't leave me alone.</p>
                </header>

                <div className='border-t border-b border-dashed h-8 mt-30 border-[#000000]/20'>
                    <ul className='flex ml-30 h-full items-center gap-1'>
                        {
                            Menutag.map((element, index) => {
                                return (
                                    <li onClick={() => setActive(element)} key={index} className={`font-[Valley] text-[14px] cursor-pointer text-[#000000]/60 pl-3 pr-3 h-full items-center flex transition duration-200 select-none ${active === element ? "bg-[#000000]/70 text-[#ffffff]" : ""}`}>{element}</li>
                                )
                            })
                        }
                    </ul>
                </div>
                <div className='flex justify-center'>
                    <div className='border-r border-dashed w-15 border-[#000000]/20 -mt-25'></div>
                    {/* Work Data */}
                    <div className='w-full lg:w-284 pt-10 flex flex-col gap-20 pb-50 -ml-10 -mr-10'>
                        {
                            filterData.map((data, index) => {
                                return (
                                    <li
                                    key={index} className='list-none w-full p-3 border-b border-[#000000]/20 border-dashed pb-20'>
                                        
                                        <div className='lg:pl-40 mt-5'>
                                            <header className='flex justify-between items-start w-full lg:w-200 pr-3'>
                                                <div>
                                                    <h3 className='font-[Inter] text-[#000000]/90 font-bold text-[25px]'>{data.title}</h3>
                                                </div>
                                                <span className='font-[Inter] text-[13px] text-[#000000]/60 font-bold'>{data.member}</span>
                                            </header>
                                            <p className='text-[13px] font-[Inter] mt-3 text-[#000000]/60 lg:w-200 leading-7'>{data.description}</p>
                                        </div>

                                        <div 
                                        className='flex justify-center mt-5 relative'>
                                            <img onClick={() => Navigate(`/projects/${encodeURIComponent(data.imgcover)}`)} src={ImageData[data.imgcover]} className='w-200 rounded-lg border border-[#000000]/20 shadow-lg cursor-pointer hover:scale-[1.01] shadow-lg/30 transition duration-200'/>

                                        </div>
                                        

                                        <div className='lg:pl-40 mt-10 w-full lg:w-235 font-[Inter] text-[13px] text-[#000000]/80 flex justify-between items-center'>
                                            <button className='bg-[#000000] pl-3 pr-3 pt-1 pb-1 rounded-md text-[#ffffff] font-[Inter] text-[13px] cursor-pointer'>Preview</button>
                                        </div>
                                        
                                    </li>
                                )
                            })
                        }
                    </div>
                    <div className='border-l border-dashed w-15 border-[#000000]/20 -mt-25'></div>
                </div>
                <div className='border-t border-b border-dashed h-8  border-[#000000]/20 -mt-30'></div>
            </div>
        </div>
    )
}