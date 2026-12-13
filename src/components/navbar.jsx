const MenuTag = ["Home", "Work", "Experience", "About", "Activities"];
import { useEffect, useState } from 'react';
import ArrowIcon from '../../public/arrow.png';
import Coffee from '../coffee/coffee.jsx';
import WHL from '/public/WHL.png';

import { motion } from 'motion/react';

//animate 
const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
}

const items = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

export default function Navbar({ScrollToSection, HomeRef, WorkRef, ExperienceRef, AboutRef, ActivitiesRef, ContactRef}) {

    const [active, setActive] = useState("Home");
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 80);
        };

        // Check initial scroll position
        handleScroll();

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    })

    useEffect(() => {

        const sections = [
            { name: "Home", ref: HomeRef },
            { name: "Work", ref: WorkRef },
            { name: "Experience", ref: ExperienceRef },
            { name: "About", ref: AboutRef },
            { name: "Activities", ref: ActivitiesRef },
        ];

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActive(entry.target.dataset.section);
                    }
                });
            },
            {
                root: null,
                threshold: 0,
                rootMargin: "-25% 0px -65% 0px"
            }
        );

        sections.forEach(({ name, ref }) => {
            if (ref.current) {
                ref.current.dataset.section = name;
                observer.observe(ref.current);
            }
        });

        return () => observer.disconnect();
    }, [HomeRef, WorkRef, ExperienceRef, AboutRef, ActivitiesRef]);

    const handleMenuTag = (element) => {
        setActive(element)

        element === "Work" ? ScrollToSection(WorkRef) : ""
        element === "Home" ? ScrollToSection(HomeRef) : ""
        element === "Experience" ? ScrollToSection(ExperienceRef) : ""
        element === "About" ? ScrollToSection(AboutRef) : ""
        element === "Activities" ? ScrollToSection(ActivitiesRef) : ""
    }

    return (
        <div className={`w-full sticky top-0 z-50 flex justify-center h-18 items-center border-[#000000]/20 ${scrolled ? "border-b border-[#000000]/20 backdrop-blur-lg transition duration-200" : "transition duration-200 "}`}>
            <motion.nav 
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0, }}
            transition={{ delay: 3.7}}
            viewport={{ once: true, amount: 1.5 }}
            className="flex pl-4 pr-4 justify-between lg:w-320 lg:justify-between w-full h-full items-center">
                {/* Logo Container */}
                <div className='flex justify-center gap-3 items-center'>
                    <img src={WHL} className='w-15'/>
                    <span className='font-[Montserrat] font-bold text-[#000000]/80 text-[18px]'>Win Htet Lin</span>
                </div>

                {/* Action */}
                <div className="flex justify-end items-center h-full gap-2">
                    {/* Menutags Container */}
                    <motion.ul 
                    variants={container}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    className="hidden lg:flex font-[Valley] gap-1 text-[13px] lg:text-[15px] items-center justify-end border border-[#0f2a47]/20 p-1.5 rounded-3xl backdrop-blur-lg bg-[#000000]/5">
                        {
                            MenuTag.map((element, index) => {
                                return (
                                    <motion.li variants={items} onClick={() => handleMenuTag(element)} key={index} className={`list-none pl-4 pr-4 pt-1 pb-1 rounded-[30px] text-[13px] text-[#000000]/80 flex justify-center items-center transition duration-200 cursor-pointer hover:text-[#fff] hover:bg-[#0f2a47] ${active === element ? "bg-[#0f2a47] text-[#fff]" : ""}`}>{element}</motion.li>
                                )
                            })
                        }
                    </motion.ul>
                    {/* <button className="border border-[#000]/20 h-10 w-10 rounded-xl"></button> */}
                    <div className=''>
                        <button onClick={() => ScrollToSection(ContactRef)} className="pl-4 pr-4 pt-2 pb-2 rounded-3xl text-[13px] bg-[#0f2a47] text-[#fff] font-[Valley] flex justify-center items-center gap-2 hover:scale-[0.9] cursor-pointer transition duration-200">Hire Me <img src={ArrowIcon} className='w-2.5 h-2.5 rotate-30'/></button>
                    </div>
                </div>
            </motion.nav>

            <Coffee />
        </div>
    )
}
