import {Link} from "react-router-dom";
import SideMenu from "../components/SideMenu.jsx";
import TopMenu from "../components/TopMenu.jsx";
import {useEffect, useState} from "react";
import userApi from "../services/userApi.js";
import './Settings.css';

import {useNavigate} from "react-router-dom";
import apiService from "../services/apiService.js";

function Settings(){
    const [currentUser, setCurrentUser] = useState(null);
    const [currUserAddr, setCurrUserAddr] = useState({});
    const [currUserPayment, setCurrUserPayment] = useState({});
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('general'); // Default active tab

    const [profilePic, setProfilePic] = useState(null);
    const [formData, setFormData] = useState({
        name: "", surname: "", email: "", password: "", bio: ""
    });

    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');


    const fetchCurrentUser = async () => {
        try {
            const data = await userApi.fetchCurrentUser(token);
            setCurrentUser(data);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchUserAddress = async () => {
        try {
            const data = await userApi.fetchUserAddress(token, userId);
           setCurrUserAddr(data);
        } catch (error) {
            console.error('Error fetching user address:', error);
        }
    }

    const fetchUserPayment = async () => {
        try {
            const data = await userApi.fetchUserPaymentInfo(token, userId);
            setCurrUserPayment(data);
        } catch (error) {
            console.error('Error fetching user payment:', error);
        }
    }
    const handleLogout = () => {
        userApi.logoutUser(); // Call the logout function
        navigate('/login'); // Redirect to login page
    };


    useEffect(() => {
        fetchCurrentUser();
        fetchUserAddress();
        fetchUserPayment();
    }, []);

    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [newPassword, setNewPassword] = useState("");

    const handleProfileSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("name", currentUser.name || "");
        formData.append("surname", currentUser.surname || "");
        formData.append("email", currentUser.email || "");
        formData.append("account_type", currentUser.account_type || "");
        formData.append("bio", currentUser.bio || "");

        if (currentUser.profile_pic instanceof File) {
            formData.append("profile_pic", currentUser.profile_pic);
        }

        try {
            await userApi.updateUser(formData);
            alert("Profile updated successfully!");
        } catch (err) {
            console.error(err);
            alert("Failed to update profile.");
        }
    };

    const handleAddressSubmit = async (e) => {
        e.preventDefault();
        try {
            await userApi.updateAddress(userId, currUserAddr);
            alert("Address updated successfully!");
        } catch (err) {
            console.error(err);
            alert("Failed to update address.");
        }
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("name", currentUser.name || "");
        formData.append("surname", currentUser.surname || "");
        formData.append("email", currentUser.email || "");
        formData.append("account_type", currentUser.account_type || "");
        formData.append("bio", currentUser.bio || "");
        formData.append("password", newPassword); // ✅ Add password

        if (currentUser.profile_pic instanceof File) {
            formData.append("profile_pic", currentUser.profile_pic);
        }

        try {
            await userApi.updateUser(formData);
            alert("Password updated successfully!");
            setNewPassword("");
            setShowPasswordModal(false);
        } catch (err) {
            console.error("Failed to update password:", err);
            alert("Failed to update password.");
        }
    };

    return (
        <div>
            <SideMenu></SideMenu>
            <TopMenu user={currentUser}></TopMenu>
            <div className='settings-page'>
                <aside>
                    <div className='page-title'>
                        <h1>Settings</h1>
                    </div>
                    <button
                        className={`settings-subpage-menu ${activeTab === 'general' ? 'active' : ''}`}
                        onClick={() => setActiveTab('general')}
                    >
                        <p>General</p>
                    </button>
                    <button
                        className={`settings-subpage-menu ${activeTab === 'payment' ? 'active' : ''}`}
                        onClick={() => setActiveTab('payment')}
                    >
                        <p>Payment</p>
                    </button>
                </aside>

                <main className='main'>
                    {activeTab === 'general' && currentUser ? (
                        //general settings tab
                        <div className='general-settings'>
                            <div className='page-title'>
                                <h1>General</h1>
                            </div>
                            <form onSubmit={handleProfileSubmit} className="settings-form">
                                <h2>Edit Profile</h2>

                                <div className="form-row">
                                    <label>
                                        Name:
                                        <input
                                            type="text"
                                            value={currentUser.name || ""}
                                            onChange={(e) => setCurrentUser({ ...currentUser, name: e.target.value })}
                                        />
                                    </label>
                                    <label>
                                        Surname:
                                        <input
                                            type="text"
                                            value={currentUser.surname || ""}
                                            onChange={(e) => setCurrentUser({ ...currentUser, surname: e.target.value })}
                                        />
                                    </label>
                                </div>

                                <label>
                                    Email:
                                    <input type="email" value={currentUser.email || ""} disabled />
                                </label>

                                {/* Hidden file input and styled label */}
                                <input
                                    id="profile-picture-upload"
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setCurrentUser({ ...currentUser, profile_pic: e.target.files[0] })}
                                    style={{ display: 'none' }}
                                />
                                <label htmlFor="profile-picture-upload" className="styled-button">
                                    Change profile picture
                                </label>

                                <button type="button" onClick={() => setShowPasswordModal(true)}>
                                    Change password
                                </button>

                                <button type="submit">Save changes</button>
                            </form>

                            <form onSubmit={handleAddressSubmit} className="settings-form">
                                <h2>Edit Address</h2>
                                <div className="form-row">
                                    <label>Country:<input type="text" value={currUserAddr.country || ""} onChange={(e) => setCurrUserAddr({...currUserAddr, country: e.target.value})} /></label>
                                </div>
                                <div className="form-row">
                                    <label>City:<input type="text" value={currUserAddr.city_town || ""} onChange={(e) => setCurrUserAddr({...currUserAddr, city_town: e.target.value})} /></label>
                                    <label>Postal code:<input type="text" value={currUserAddr.post_code || ""} onChange={(e) => setCurrUserAddr({...currUserAddr, postal_code: e.target.value})} /></label>
                                </div>
                                <div className="form-row">
                                    <label>Street:<input type="text" value={currUserAddr.street || ""} onChange={(e) => setCurrUserAddr({...currUserAddr, street: e.target.value})} /></label>
                                    <label>Nr:<input type="text" value={currUserAddr.house_nr || ""} onChange={(e) => setCurrUserAddr({...currUserAddr, nr: e.target.value})} /></label>
                                    <label>Door:<input type="text" value={currUserAddr.door || ""} onChange={(e) => setCurrUserAddr({...currUserAddr, door: e.target.value})} /></label>
                                </div>
                                <label>Other:<textarea value={currUserAddr.other || ""} onChange={(e) => setCurrUserAddr({...currUserAddr, other: e.target.value})} /></label>
                                <button type="submit">Save changes</button>
                            </form>

                            <button className="logout-btn" onClick={handleLogout}>Log out</button>
                            <button className="delete-btn" onClick={async () => {
                                if (window.confirm('Are you sure you want to delete this request?')) {
                                    try {
                                        await userApi.deleteUser(userId, token);
                                        alert("Account deleted successfully.");
                                        navigate('/login'); // Redirect to login page after deletion
                                    } catch (error) {
                                        console.error("Failed to delete account:", error);
                                        alert("Failed to delete account.");
                                    }
                                }
                            }}>Delete Account</button>
                        </div>
                    ) : activeTab === 'payment' && currentUser ? (
                        //payment settings tab
                        <div className="general-settings">
                            <div className="page-title">
                                <h1>Payment</h1>
                            </div>

                            {currentUser.account_type === "business" ? (
                                <>


                                    <form
                                        onSubmit={async (e) => {
                                            e.preventDefault();
                                            try {
                                                await userApi.updatePayment(userId, currUserPayment);
                                                alert("Payment info updated!");
                                            } catch (err) {
                                                console.error(err);
                                                alert("Failed to update payment.");
                                            }
                                        }}
                                        className="settings-form"
                                    >
                                        <p className="notice">This page is only available for business accounts.</p>
                                        <button
                                            className="styled-button"
                                            onClick={async () => {
                                                const updatedUser = { ...currentUser, account_type: "regular" };
                                                const formData = new FormData();
                                                Object.entries(updatedUser).forEach(([key, val]) => {
                                                    if (val !== null && val !== undefined) formData.append(key, val);
                                                });
                                                try {
                                                    await userApi.updateUser(formData);
                                                    await apiService.deletePayment(userId); // 🔥 DELETE payment
                                                    setCurrentUser(updatedUser);
                                                    alert("Switched to regular account.");
                                                } catch (err) {
                                                    console.error(err);

                                                }
                                            }}
                                        >
                                            Switch to regular account
                                        </button>
                                        <h2>Edit Payment Info</h2>
                                        <div className="form-row">
                                            <label>
                                                Price per plant (€):
                                                <input
                                                    type="number"
                                                    step="0.01"
                                                    value={currUserPayment.daily_rate || ""}
                                                    onChange={(e) =>
                                                        setCurrUserPayment({ ...currUserPayment, daily_rate: e.target.value })
                                                    }
                                                />
                                            </label>
                                            <label>
                                                Preferred payment method:
                                                <select
                                                    value={currUserPayment.pref_pay_method || ""}
                                                    onChange={(e) =>
                                                        setCurrUserPayment({ ...currUserPayment, pref_pay_method: e.target.value })
                                                    }
                                                >
                                                    <option value="">Select</option>
                                                    <option value="cash">Cash</option>
                                                    <option value="card">Card</option>
                                                </select>
                                            </label>

                                        </div>
                                        <p className='notice'>* Besides your set price per plant, users will be charged an additional 2.49€/day as a
                                        keeping tax, for each day you spend taking care of their plant.</p>
                                        <button type="submit">Save changes</button>
                                    </form>
                                </>
                            ) : (
                                <>
                                    <p className="notice">This page is only available for business accounts.</p>
                                    <button
                                        className="styled-button"
                                        onClick={async () => {
                                            const updatedUser = { ...currentUser, account_type: "business" };
                                            const formData = new FormData();
                                            Object.entries(updatedUser).forEach(([key, val]) => {
                                                if (val !== null && val !== undefined) formData.append(key, val);
                                            });
                                            try {
                                                await userApi.updateUser(formData);
                                                await userApi.submitPayment(userId, {
                                                    daily_rate: 10, // 🔁 Or collect from a modal/form
                                                    pref_pay_method: "cash"
                                                });
                                                setCurrentUser(updatedUser);
                                                alert("Switched to business account.");
                                            } catch (err) {
                                                console.error(err);
                                                alert("Failed to switch account type.");
                                            }
                                        }}
                                    >
                                        Switch to business account
                                    </button>
                                </>
                            )}
                        </div>
                    ) : null}
                </main>
                {/*Password change modal*/}
                {showPasswordModal && (
                    <div className="password-modal-overlay">
                        <div className="password-modal">
                            <button className="close-btn" onClick={() => setShowPasswordModal(false)}>✖</button>
                            <form onSubmit={handlePasswordSubmit}>
                                <label>
                                    New password:
                                    <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
                                </label>
                                <button type="submit">Submit</button>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}


export default Settings;