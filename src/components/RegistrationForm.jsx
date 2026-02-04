import React, { useState } from "react";
import "../style/RegistrationForm.css";

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    courierServiceName: "",
    courierWebsite: "",
    address: "",
    email: "",
    town: "",
    city: "",
    state: "",
    country: "",
    postalCode: "",
    mobile: "",
    serviceCity: false,
    serviceState: false,
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const validate = () => {
    let temp = {};

    if (!formData.courierServiceName) temp.courierServiceName = "Required";
    if (!formData.courierWebsite) temp.courierWebsite = "Required";

    if (!formData.address) temp.address = "Required";

    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email))
      temp.email = "Enter valid email";

    if (!formData.city) temp.city = "Required";
    if (!formData.state) temp.state = "Required";
    if (!formData.country) temp.country = "Required";

    if (!formData.postalCode || !/^\d{6}$/.test(formData.postalCode))
      temp.postalCode = "Postal code must be 6 digits";

    if (!formData.mobile || !/^[6-9]\d{9}$/.test(formData.mobile))
      temp.mobile = "Enter valid 10-digit mobile number";

    if (!formData.password || formData.password.length < 6)
      temp.password = "Min 6 characters";

    if (formData.password !== formData.confirmPassword)
      temp.confirmPassword = "Passwords do not match";

    if (!formData.agree) temp.agree = "You must accept terms";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    alert("Form submitted successfully!");
  };

  return (
    <div className="form-wrapper">
      <div className="form-card">
        <h2>Create Your Courier Account</h2>

        <form onSubmit={handleSubmit}>
          {/* Row 1 */}
          <div className="row">
            <div className="input-group">
              <label>Courier Service Name*</label>
              <input
                type="text"
                name="courierServiceName"
                placeholder="Enter your business name"
                value={formData.courierServiceName}
                onChange={handleChange}
              />
              {errors.courierServiceName && <p className="error">{errors.courierServiceName}</p>}
            </div>

            <div className="input-group">
              <label>Courier Service Website*</label>
              <input
                type="text"
                name="courierWebsite"
                placeholder="Enter your business contact Name"
                value={formData.courierWebsite}
                onChange={handleChange}
              />
              {errors.courierWebsite && <p className="error">{errors.courierWebsite}</p>}
            </div>
          </div>

          {/* Row 2 */}
          <div className="row">
            <div className="input-group">
              <label>Address (Head Office)*</label>
              <input
                type="text"
                name="address"
                placeholder="Enter your business address"
                value={formData.address}
                onChange={handleChange}
              />
              {errors.address && <p className="error">{errors.address}</p>}
            </div>

            <div className="input-group">
              <label>Email ID*</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your business address"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <p className="error">{errors.email}</p>}
            </div>
          </div>

          {/* Row 3 */}
          <div className="row">
            <div className="input-group">
              <label>Town*</label>
              <input
                type="text"
                name="town"
                placeholder="Enter your town"
                value={formData.town}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>City*</label>
              <input
                type="text"
                name="city"
                placeholder="Enter your city"
                value={formData.city}
                onChange={handleChange}
              />
              {errors.city && <p className="error">{errors.city}</p>}
            </div>
          </div>

          {/* Row 4 */}
          <div className="row">
            <div className="input-group">
              <label>State*</label>
              <input
                type="text"
                name="state"
                placeholder="Enter your State"
                value={formData.state}
                onChange={handleChange}
              />
              {errors.state && <p className="error">{errors.state}</p>}
            </div>

            <div className="input-group">
              <label>Country*</label>
              <select name="country" value={formData.country} onChange={handleChange}>
                <option value="">Select your country</option>
                <option value="India">India</option>
              </select>
              {errors.country && <p className="error">{errors.country}</p>}
            </div>
          </div>

          {/* Row 5 */}
          <div className="row">
            <div className="input-group">
              <label>Postal Code*</label>
              <input
                type="text"
                name="postalCode"
                placeholder="395007"
                value={formData.postalCode}
                onChange={handleChange}
              />
              {errors.postalCode && <p className="error">{errors.postalCode}</p>}
            </div>

            <div className="input-group">
              <label>Mobile No*</label>
              <div className="mobile-field">
                <span className="flag">🇮🇳</span>
                <input
                  type="text"
                  name="mobile"
                  placeholder="+91 987654 42580"
                  value={formData.mobile}
                  onChange={handleChange}
                />
              </div>
              {errors.mobile && <p className="error">{errors.mobile}</p>}
            </div>
          </div>

          {/* Service Available */}
          <div className="service-box">
            <label>Service Available</label>

            <div className="checkboxes">
              <label>
                <input
                  type="checkbox"
                  name="serviceCity"
                  checked={formData.serviceCity}
                  onChange={handleChange}
                />{" "}
                City
              </label>

              <label>
                <input
                  type="checkbox"
                  name="serviceState"
                  checked={formData.serviceState}
                  onChange={handleChange}
                />{" "}
                State
              </label>
            </div>
          </div>

          {/* Password Row */}
          <div className="row">
            <div className="input-group">
              <label>Password*</label>
              <input
                type="password"
                name="password"
                placeholder="Create a secure password"
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password && <p className="error">{errors.password}</p>}
            </div>

            <div className="input-group">
              <label>Confirm Password*</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              {errors.confirmPassword && <p className="error">{errors.confirmPassword}</p>}
            </div>
          </div>

          {/* Terms */}
          <div className="agree-box">
            <label>
              <input
                type="checkbox"
                name="agree"
                checked={formData.agree}
                onChange={handleChange}
              />{" "}
              I Agree Terms & Conditions and Privacy Policy
            </label>
            {errors.agree && <p className="error">{errors.agree}</p>}
          </div>

          {/* Buttons */}
          <div className="buttons">
            <button type="reset" className="reset-btn">
              Reset
            </button>
            <button type="submit" className="submit-btn">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegistrationForm;
