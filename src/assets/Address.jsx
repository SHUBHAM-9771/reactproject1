import React from 'react'
import './Address.css'

const Address = () => {
  return (
    <section className="address-section">
        <div className="address-container">

            <div className="address-header">
            <h1>ZAIKA INDIA</h1>
            </div>

            <div className="address-form-section">
            <p className="form-title">Delivery Address</p>

            <form className="address-form">

                <div className="form-group">
                <label for="fullname">Full Name :</label><br/>
                <input type="text" id="fullname" placeholder="Full Name" />
                </div>

                <div className="form-group">
                <label for="mobilenumber">Mobile Number :</label><br />
                <input type="number" id="mobilenumber" placeholder="Mobile Number" />
                </div>

                <div className="form-group">
                <label for="housenumber">House Number :</label><br />
                <input type="text" id="housenumber" placeholder="House Number" />
                </div>

                <div className="form-group">
                <label for="street">Street :</label><br />
                <input type="text" id="street" placeholder="Street/House No" />
                </div>

                <div className="form-group">
                <label for="state">state :</label><br/>
                 <select id="state">
                        <option value="">Select State</option>
                        <option value="Delhi">Delhi</option>
                        <option value="Gujrat">Gujrat</option>
                        <option value="Bihar">Bihar</option>
                        <option value="Maharashtra">Maharashtra</option>
                        <option value="Bengal">West Bengal</option>
                        <option value="Punjab">Punjab</option>
                    </select> 
                </div>

                <div class="form-group">
                    <label for="city">State :</label><br />
                    <select id="city">
                        <option value="">Select City</option>
                    </select>
                </div>

                <div className="form-group">
                <label for="pincode">Pincode :</label><br />
                <input type="number" id="pincode" placeholder="Pincode" />
                </div>

                <div className="form-group">
                <label for="landmark">Landmark :</label><br />
                <input type="text" id="landmark" placeholder="Landmark" />
                </div>

            </form>
            </div>

            <div className="address-button">
            <button type="button" class="continue-btn" onclick="change()">Save & Continue</button>
            </div>

            <div className="address-footer">
            <p>Zaika India - Royal Taste of All States</p>
            </div>

        </div>
    </section>

  )
}

export default Address