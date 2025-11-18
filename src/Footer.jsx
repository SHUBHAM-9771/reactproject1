import React from 'react'
import instagram from '../src/instagram.png'
import linkedin from '../src/linkedin.png'
import twitter from '../src/twitter.png'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="highlight1">
             <div className="card1">
                <div className="heading">Zaika India.</div>
                <div className="discription">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Accusantium minima nostrum sapiente accusamus, voluptates quas cum autem dolor maiores harum delectus facere, in, quae itaque aut eligendi nulla quisquam voluptatum.</div>
               <div className="logo">
                    <div><img src={instagram} alt="" /></div>
                    <div><img src= {linkedin} alt="" /></div>
                    <div><img src= {twitter} alt="" /></div>
              </div>
              </div>

              <div className="card2">
                  <div className="t1">Company</div>
                  <p>Home</p>
                  <p>About Us</p>
                  <p>Delivery</p>
                  <p>Privacy policy</p>
              </div>

              <div className="card3">
                  <div className="t1">GET IN TOUCH</div>
                  <p>+1-212-456-7890</p>
                  <p>Zaika@Gmail.com</p>
              </div> 
    </footer> 

  )
}

export default Footer