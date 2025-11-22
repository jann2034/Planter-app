import { useState } from "react";
import apiService from "../services/apiService";
import userApi from "../services/userApi";
import { useNavigate } from "react-router-dom";
import countryCityData from "../data/countries.min.json";
import './Register.css'

export default function Register() {
    const [step, setStep] = useState(0); // 0: choose type, 1: personal info, 2: address, 3: (optional) payment
    const [accountType, setAccountType] = useState("");
    const [profilePic, setProfilePic] = useState(null);
    const [formData, setFormData] = useState({
        name: "", surname: "", email: "", password: "", bio: ""
    });
    const [addressData, setAddressData] = useState({
        country: "",
        country_code: "",
        city_town: "",
        post_code: "",
        street: "",
        house_nr: "",
        door: "",
        other: ""
    });
    const [filteredCountries, setFilteredCountries] = useState([]);
    const [filteredCities, setFilteredCities] = useState([]);
    const [showCountryDropdown, setShowCountryDropdown] = useState(false);
    const [showCityDropdown, setShowCityDropdown] = useState(false);


    const [paymentData, setPaymentData] = useState({
        daily_rate: "", pref_pay_method: ""
    });

    const navigate = useNavigate();

    const handleAccountTypeSelect = (type) => {
        setAccountType(type);
        setStep(1);
    };

    const handleInputChange = (e, setter) => {
        const { name, value } = e.target;

        if (name === "country") {
            const matches = Object.keys(countryCityData).filter(country =>
                country.toLowerCase().startsWith(value.toLowerCase())
            );
            setFilteredCountries(matches);
            setShowCountryDropdown(true);
        }

        if (name === "city_town" && addressData.country) {
            const cities = countryCityData[addressData.country] || [];
            const matches = cities.filter(city =>
                city.toLowerCase().startsWith(value.toLowerCase())
            );
            setFilteredCities(matches);
            setShowCityDropdown(true);
        }

        setter(prev => ({ ...prev, [name]: value }));
    };

    const handleRegister = async () => {
        try {
            const data = new FormData();
            data.append("account_type", accountType);
            for (let key in formData) {
                data.append(key, formData[key]);
            }
            if (profilePic) {
                data.append("profile_pic", profilePic);
            }

            const res = await userApi.registerUser(data); // FormData now
            const { token, userId } = res;
            localStorage.setItem("token", token);
            localStorage.setItem("userId", userId);
            setStep(2);
        } catch (err) {
            console.error("Registration error:", err);
        }
    };



    const handleAddressSubmit = async () => {
        const userId = localStorage.getItem("userId");
        console.log("userId:", userId);
        try {
            await userApi.submitAddress(userId, addressData);
            if (accountType === "business") {
                setStep(3);
            } else {
                navigate(`/profile`);
            }
        } catch (err) {
            console.error("Address submit error:", err);
        }
    };

    const handlePaymentSubmit = async () => {
        const userId = localStorage.getItem("userId");
        try {
            await userApi.submitPayment(userId, paymentData);
            navigate(`/profile`);
        } catch (err) {
            console.error("Payment submit error:", err);
        }
    };

    return (
        <div className="register-container">
            {step === 0 && (
                <div>
                    <h2>Select account type</h2>
                    <button onClick={() => handleAccountTypeSelect("regular")}>Regular</button>
                    <button onClick={() => handleAccountTypeSelect("business")}>Business</button>
                </div>
            )}

            {step === 1 && (
                <div>
                    <h2>Register Info</h2>
                    {["name", "surname", "email", "password", "bio"].map(field => (
                        <input
                            key={field}
                            name={field}
                            type={field === "password" ? "password" : "text"}
                            placeholder={field}
                            value={formData[field]}
                            onChange={(e) => handleInputChange(e, setFormData)}
                        />
                    ))}

                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setProfilePic(e.target.files[0])}
                    />
                    <button onClick={handleRegister}>Next</button>
                </div>
            )}

            {step === 2 && (
                <div style={{ position: "relative" }}>
                    <h2>Address Info</h2>

                    {/* Country Input with Autocomplete */}
                    <div style={{ position: "relative" }}>
                        <input
                            name="country"
                            type="text"
                            placeholder="Country"
                            value={addressData.country}
                            onChange={(e) => handleInputChange(e, setAddressData)}
                            onFocus={() => setShowCountryDropdown(true)}
                            onBlur={() => setTimeout(() => setShowCountryDropdown(false), 100)}
                        />
                        {showCountryDropdown && filteredCountries.length > 0 && (
                            <ul className="dropdown">
                                {filteredCountries.map((country, idx) => (
                                    <li
                                        key={idx}
                                        onClick={() => {
                                            setAddressData(prev => ({ ...prev, country }));
                                            setShowCountryDropdown(false);
                                            setFilteredCities([]);
                                        }}
                                    >
                                        {country}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* City Input with Autocomplete */}
                    <div style={{ position: "relative" }}>
                        <input
                            name="city_town"
                            type="text"
                            placeholder="City"
                            value={addressData.city_town}
                            onChange={(e) => handleInputChange(e, setAddressData)}
                            onFocus={() => setShowCityDropdown(true)}
                            onBlur={() => setTimeout(() => setShowCityDropdown(false), 100)}
                        />
                        {showCityDropdown && filteredCities.length > 0 && (
                            <ul className="dropdown">
                                {filteredCities.map((city, idx) => (
                                    <li
                                        key={idx}
                                        onClick={() => {
                                            setAddressData(prev => ({ ...prev, city_town: city }));
                                            setShowCityDropdown(false);
                                        }}
                                    >
                                        {city}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* Other Address Inputs */}
                    <input
                        name="country_code"
                        type="text"
                        placeholder="Country Code"
                        value={addressData.country_code}
                        onChange={(e) => handleInputChange(e, setAddressData)}
                    />
                    <input
                        name="post_code"
                        type="text"
                        placeholder="Post Code"
                        value={addressData.post_code}
                        onChange={(e) => handleInputChange(e, setAddressData)}
                    />
                    <input
                        name="street"
                        type="text"
                        placeholder="Street"
                        value={addressData.street}
                        onChange={(e) => handleInputChange(e, setAddressData)}
                    />
                    <input
                        name="house_nr"
                        type="text"
                        placeholder="House Number"
                        value={addressData.house_nr}
                        onChange={(e) => handleInputChange(e, setAddressData)}
                    />
                    <input
                        name="door"
                        type="text"
                        placeholder="Door"
                        value={addressData.door}
                        onChange={(e) => handleInputChange(e, setAddressData)}
                    />
                    <input
                        name="other"
                        type="text"
                        placeholder="Other"
                        value={addressData.other}
                        onChange={(e) => handleInputChange(e, setAddressData)}
                    />

                    <button onClick={handleAddressSubmit}>Next</button>
                </div>
            )}

            {step === 3 && (
                <div>
                    <h2>Payment Info</h2>
                    <input
                        name="daily_rate"
                        type="number"
                        placeholder="Daily Rate"
                        value={paymentData.daily_rate}
                        onChange={(e) => handleInputChange(e, setPaymentData)}
                    />
                    <input
                        name="pref_pay_method"
                        type="text"
                        placeholder="Preferred Payment Method"
                        value={paymentData.pref_pay_method}
                        onChange={(e) => handleInputChange(e, setPaymentData)}
                    />
                    <button onClick={handlePaymentSubmit}>Submit</button>
                </div>
            )}
        </div>
    );
}