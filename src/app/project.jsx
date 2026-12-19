import ProjectShowcase from "../components/projectshowcase";
import { useRef } from 'react';

import { Toaster } from 'react-hot-toast'

export default function Project({}) {

    const ScrollToSection = (ref) => {
        ref.current?.scrollIntoView({
        behavior: "smooth",
        block: "start"
        })
    }

    const ProjectShowcasehome = useRef(null);

    return (
        <>
            <ProjectShowcase 
            ScrollToSection = {ProjectShowcasehome}
            />
            <Toaster />
        </>
    )
}