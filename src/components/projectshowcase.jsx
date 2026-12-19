
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/navbar.jsx';
import WorkData from '../assets/data/work.json';
import ImageData from '../assets/connector.js';

import toast from 'react-hot-toast'

const Menutag = ["#All", "#Finished", "#Ongoing", "#Plan"];

export default function ProjectShowcase({ ProjectShowcasehome }) {
    const [active, setActive] = useState("#All");
    const navigate = useNavigate();

    const handleToast = () => {
        toast.error("Not Public")
    }

    const filterData = WorkData.filter((data) => {
        if (active === "#All") return true;
        return data.process === active.replace("#", "");
    });

    return (
        <main className="w-full min-h-screen flex flex-col items-center overflow-hidden">

            <section
                ref={ProjectShowcasehome}
                className="w-full max-w-[1280px] px-4 sm:px-6 lg:px-10 pt-16 sm:pt-20 pb-24"
            >

                {/* Header */}
                <header className="w-full max-w-4xl mx-auto">
                    <button
                        onClick={() => navigate("/")}
                        className="font-[Inter] text-[#000000]/60 text-sm cursor-pointer hover:text-black transition"
                    >
                        ← Back to home
                    </button>

                    <h1 className="font-[Inter] font-bold text-2xl sm:text-3xl mt-5 text-[#000000]/70">
                        Projects
                    </h1>

                    <p className="font-[Valley] text-[#000000]/60 text-sm sm:text-base mt-2 max-w-xl leading-relaxed">
                        Real things I've shipped, and a few things I built just because the problem wouldn't leave me alone.
                    </p>
                </header>

                {/* Filter navigation */}
                <div className="border-t border-b border-dashed h-10 mt-16 sm:mt-24 border-[#000000]/20 overflow-x-auto pl-3">
                    <ul className="flex h-full items-center justify-center sm:justify-start sm:pl-8 lg:pl-20 gap-1 min-w-max">
                        {Menutag.map((element) => (
                            <li
                                onClick={() => setActive(element)}
                                key={element}
                                className={`font-[Valley] text-sm cursor-pointer px-4 h-full flex items-center justify-center transition duration-200 select-none whitespace-nowrap ${
                                    active === element
                                        ? "bg-[#000000]/70 text-white"
                                        : "text-[#000000]/60 hover:bg-black/5"
                                }`}
                            >
                                {element}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Project list with side borders */}
                <div className="flex justify-center relative">

                    {/* Left dashed border */}
                    <div className="hidden sm:block w-8 lg:w-14 shrink-0 border-r border-dashed border-[#000000]/20 -mt-30" />

                    {/* Project content */}
                    <div className="w-full max-w-5xl px-2 sm:px-6 lg:px-12 pt-10 sm:pt-14 flex flex-col gap-14 sm:gap-20 pb-20">

                        {
                        filterData.map((data) => (
                            <article
                                key={data.title}
                                className="list-none w-full border-b border-dashed border-[#000000]/20 pb-12 sm:pb-16"
                            >

                                {/* Project information */}
                                <div className="w-full max-w-4xl mx-auto mt-2 sm:mt-5">

                                    <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">

                                        <h2 className="font-[Inter] text-black/90 font-bold text-xl sm:text-2xl">
                                            {data.title}
                                        </h2>

                                        <span className="font-[Inter] text-xs sm:text-[13px] text-[#000000]/60 font-bold">
                                            {data.member}
                                        </span>

                                    </header>

                                    <p className="text-xs sm:text-[13px] font-[Inter] mt-3 text-[#000000]/60 leading-6 sm:leading-7">
                                        {data.description}
                                    </p>

                                </div>

                                {/* Project image */}
                                <div className="w-full max-w-4xl mx-auto mt-6 sm:mt-8">
                                    <img
                                        src={ImageData[data.imgcover]}
                                        alt={`${data.title} project preview`}
                                        loading="lazy"
                                        className="block w-full h-auto rounded-lg border border-[#000000]/20 shadow-lg shadow-black/10 object-cover transition duration-300 hover:scale-[1.01]"
                                    />
                                </div>

                                {/* Preview button */}
                                <div className="w-full max-w-4xl mx-auto mt-6 flex justify-start sm:justify-end">
                                    <button
                                        onClick={() => data.public === true ? window.open(data.demolink) : toast.error("Not Public")}
                                        type="button"
                                        className="bg-black px-4 py-2 rounded-md text-white font-[Inter] text-xs sm:text-[13px] cursor-pointer hover:bg-black/80 transition duration-200"
                                    >
                                        Preview ↗
                                    </button>
                                </div>

                            </article>
                        ))}

                        {filterData.length === 0 && (
                            <p className="text-center text-sm text-black/50 py-16">
                                No projects found.
                            </p>
                        )}

                    </div>

                    {/* Right dashed border */}
                    <div className="hidden sm:block w-8 lg:w-14 shrink-0 border-l border-dashed border-[#000000]/20 -mt-30" />

                </div>

                {/* Bottom border */}
                <div className="border-t border-b border-dashed h-8 border-[#000000]/20 -mt-28" />

            </section>
        </main>
    );
}
