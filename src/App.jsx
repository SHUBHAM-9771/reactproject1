import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from "./assets/Home";
import About from "./assets/About";
import Address from "./assets/Address";
import Navbar from './Navbar';
import Footer from './Footer'


function App() {
  return (
    <>
      <div> 
        <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home/>}></Route>
          <Route path="/Home" element={<Home/>}></Route>
          <Route path="/About" element={<About/>}></Route>
          <Route path="/Address" element={<Address />}></Route>

        </Routes>
        <Footer />
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
