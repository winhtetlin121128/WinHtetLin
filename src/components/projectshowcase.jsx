
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import Navbar from '../components/navbar.jsx';
const Menutag = ["#All", "#Finished", "#Ongoing", "#Plan"];
import WorkData from '../assets/data/work.json';


export default function ProjectShowcase({ProjectShowcasehome}) {

    const [active, setActive] = useState("#All");
    const Navigate = useNavigate();

    return (
        <div className='w-full h-full flex flex-col items-center'>
            {/* <nav className='w-full h-25 flex justify-center sticky z-50 top-0'>
                <Navbar />
            </nav> */}
            <div ref={ProjectShowcasehome} className='w-full lg:w-320 p-3 pb-30 pt-20'>
                <header className='w-full lg:w-320'>
                    <span onClick={() => Navigate("/")} className='font-[Inter] text-[#000000]/60 text-[15px] cursor-pointer hover:text-[#000000]/100'>back to home</span>
                    <h3 className='font-[Inter] font-bold text-[20px] lg:text-[25px] mt-5'>Projects</h3>
                    <p className='font-[Valley] text-[#000000]/60 text-[13px] lg:text-[15px] w-120'>Real things I've shipped, and a few things I built just because the problem wouldn't leave me alone.</p>
                </header>

                <div className='border-t border-b border-dashed h-10 mt-30 border-[#000000]/20'>
                    <ul className='flex ml-20 h-full items-center gap-1'>
                        {
                            Menutag.map((element, index) => {
                                return (
                                    <li onClick={() => setActive(element)} key={index} className={`font-[Valley] text-[14px] cursor-pointer text-[#000000]/60 pl-3 pr-3 pt-1 pb-1 transition duration-200 ${active === element ? "bg-[#000000]/70 text-[#ffffff]" : ""}`}>{element}</li>
                                )
                            })
                        }
                    </ul>
                </div>
                <div className='flex justify-center'>
                    <div className='border-r border-dashed w-15 border-[#000000]/20 -mt-25'></div>
                    {/* Work Data */}
                    <div className='w-full lg:w-284 p-3 pt-10 flex flex-col gap-20 pb-50'>
                        {
                            WorkData.map((data, index) => {
                                return (
                                    active === "#All" ? <li
                                        key={index} className='list-none w-full p-3'>
                                        
                                        <div 
                                        initial={{ opacity: 0, y: 100 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 1.5 }}
                                        className='flex justify-center mt-5'>
                                            <img src={data.imgcover} className='w-200 rounded-lg border border-[#000000]/20 shadow-lg'/>
                                        </div>
                                        <div className='lg:pl-37 mt-5'>
                                            <header className='flex justify-between items-start w-full lg:w-200 pr-3'>
                                                <div>
                                                    <h3 className='font-[Inter] text-[#000000]/60 font-bold text-[20px]'>{data.title}</h3>
                                                    <span className='font-[Valley] text-[13px] pl-3 pr-3 pb-1 pt-1 text-start border mt-3 border-[#000000]/20 border-dashed'>{data.process}</span>
                                                </div>
                                                <span className='font-[Inter] text-[13px] text-[#000000]/60 font-bold'>{data.member}</span>
                                            </header>
                                            <p className='text-[13px] font-[Inter] mt-5 text-[#000000]/60 lg:w-200 leading-7'>{data.description}</p>
                                        </div>

                                        <div className='lg:pl-37 mt-10 w-full lg:w-235 font-[Inter] text-[13px] text-[#000000]/80 flex justify-between items-center'>
                                            <span>Preview</span>
                                            <span className='text-blue-600'>Repo</span>
                                        </div>
                                        
                                    </li> : ""
                                )
                            })
                        }
                    </div>
                    <div className='border-l border-dashed w-15 border-[#000000]/20 -mt-25'></div>
                </div>
                <div className='border-t border-b border-dashed h-10  border-[#000000]/20 -mt-30'></div>
            </div>
        </div>
    )
}