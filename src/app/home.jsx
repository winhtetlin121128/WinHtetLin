import Navbar from '../components/navbar.jsx';
import HomeSession from '../components/home.jsx';
import WorkSession from '../components/work.jsx';
import ExperienceSession from '../components/experience.jsx';
import AboutSession from '../components/about.jsx';
import ActivitiesSession from '../components/activities.jsx';
import ContactSession from '../components/contact.jsx';
import FooterSession from '../components/footer.jsx';
import DownloadModal from '../components/modal.jsx';
import InteractiveDots from '../cursor.jsx';
import ScrollProgress from '../components/scrollbar.jsx';

import toast,{ Toaster } from 'react-hot-toast';

import Coffee from '../coffee/coffee.jsx';
import { useRef, useState, useEffect } from 'react';

export default function Home() {

  const [isPreloaderActive, setIsPreloaderActive] = useState(true);

  // Disable body scrolling while intro animation runs
  useEffect(() => {
    if (isPreloaderActive) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isPreloaderActive]);

  const ScrollToSection = (ref) => {
    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    })
  }

  const HomeRef = useRef(null);
  const WorkRef = useRef(null);
  const ExperienceRef = useRef(null);
  const AboutRef = useRef(null);
  const ActivitiesRef = useRef(null);
  const ContactRef = useRef(null);

  return (
    <div className='relative min-h-screen'>
      {isPreloaderActive && (
        <DownloadModal onComplete={() => setIsPreloaderActive(false)} />
      )}
      <InteractiveDots />


      <div className='relative z-10'>
        <Navbar
        ScrollToSection = {ScrollToSection}
        HomeRef = {HomeRef}
        WorkRef = {WorkRef}
        ExperienceRef = {ExperienceRef}
        AboutRef = {AboutRef}
        ActivitiesRef = {ActivitiesRef}
        ContactRef = {ContactRef}
        />
        <ScrollProgress />
        <HomeSession 
        ScrollToSection = {ScrollToSection}
        HomeRef = {HomeRef}
        WorkRef = {WorkRef}
        />
        <WorkSession 
        WorkRef = {WorkRef}
        />
        <ExperienceSession 
        ExperienceRef = {ExperienceRef}
        />
        <AboutSession 
        AboutRef = {AboutRef}
        />
        <ActivitiesSession 
        ActivitiesRef = {ActivitiesRef}
        />
        <ContactSession 
        ContactRef = {ContactRef}
        />
        <FooterSession 
        ScrollToSection = {ScrollToSection}
        HomeRef = {HomeRef}
        />

        <Toaster />
      </div>

    </div>
  )
}