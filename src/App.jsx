import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from './app/home';
import Project from './app/project';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/projects" element={<Project/>}></Route>
      </Routes> 
    </BrowserRouter>
  )
}