import React from 'react'
import food1 from '../assets/food1.jpg'
import food2 from '../assets/food2.jpg'
import food3 from '../assets/food3.jpg'
import food_1 from '../assets/food_1.png'
import food_4 from '../assets/food_4.png'
import food_2 from '../assets/food_2.png'
import food_3 from '../assets/food_3.png'
import instagram from '../assets/instagram.png'
import linkedin from '../assets/linkedin.png'
import facebook from '../assets/twitter.png'
import './Home.css'

const Home = () => {
  return (
      <section className="hero">
            <div className="poster">
        <div className="left">
                <div className="brand">
                    <h1>ZAIKA INDIA</h1>
                    <div className="sub">Royal Taste of All States</div>
                    <div className="tagline">From Kashmir to Kanyakumari — Flavours of India in One App</div>
                </div>
            

            <div className="cta">
            <a href="#" className="btn">ORDER NOW</a>
            <div className="small-info">Authentic regional dishes • Verified local chefs • Doorstep delivery</div>
            </div> 

            <div className="features">
                <div className="feature">100% Hygienic</div>
                <div className="feature">Regional Chefs</div>
                <div className="feature">Express Delivery</div>
                <div className="feature">Fresh &amp; Tasty</div>
            </div>

            <div className="qr-row">
                <div className="qr">QR</div>
                <div className="download">
                <div style={{ fontWeight: 700 }}>Scan to Order</div>
                <div className="muted">App / Website</div>
                </div>
            </div>
            
            <div className="socials">
            <a href="#"><img src={instagram} alt="instagram" /></a>
            <a href="#"><img src={linkedin} alt="linkedin" /></a>
            <a href="#"><img src={facebook} alt="twitter" /></a>
            <div className="socials-t1">Join 10k+ food lovers</div>
            </div>
        </div>

        <div className="right">
            <div className="collage">
                {/* <!-- Replace src with actual big hero food image --> */}
                <div className="big" style={{ background: "#eee" }}>
                    <a href="#"><img src={food1} alt="hero food" /></a>
                </div>

                <div className="small"><img src={food2} alt="dessert" /></div>
                <div className="small"><img src={food3} alt="noodles" /></div>
         </div>

            <div className="map-strip" aria-hidden="true">
                {/* <!-- Use these as small visual hints for states; replace images with mini icons / flags / food thumbnails --> */}
               <div className="state"><img src={food_1} alt="Punjab" /> Paratha</div>
               <div className="state"><img src={food_4} alt="Karnataka" /> Dosa</div>
               <div className="state"><img src={food_2} alt="West Bengal" /> Fish</div>
               <div className="state"><img src={food_3} alt="Bihar" /> Litti</div>
            </div>

            <div className="footer-note">Delivering authentic tastes from every state — Order now and taste the diversity of India.</div>

        </div>

    </div>
    </section>
    
  )
}

export default Home

