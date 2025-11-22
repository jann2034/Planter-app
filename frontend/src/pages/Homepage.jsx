import {Link, useNavigate} from 'react-router-dom';
import {useEffect, useState} from "react";
import apiService from "../services/apiService.js";
import userApi from "../services/userApi.js";
import SideMenu from "../components/SideMenu.jsx";
import TopMenu from "../components/TopMenu.jsx";
import './Homepage.css';
import {API_BASE_URL} from "../services/apiConfig.js";

function Homepage(){
    const [currentUser, setCurrentUser] = useState(null);
    const [currUserAddr, setCurrUserAddr] = useState({});
    const [users, setUsers] = useState([]);
    const [addresses, setAddresses] = useState([]);
    const [prices, setPrices] = useState([]);
    const [requests, setRequests] = useState([]);
    const [plants, setPlants] = useState([]);

    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');

    const getCurrentUser = async () => {
        try {
            const token = localStorage.getItem('token');
            const data = await userApi.fetchCurrentUser(token);
            setCurrentUser(data);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchUserAddr = async (userId) => {
        try {
            const data = await userApi.fetchUserAddress(token, userId);
            setCurrUserAddr(data);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const getUsers = async () => {
        try {
            const data = await userApi.fetchUsers(token);
            setUsers(data);
        } catch (error) {
            console.error('Error:', error);
            throw error;
        }
    }

    const getAddresses = async () => {
        try {
            const data = await apiService.fetchAddresses(token);
            setAddresses(data);
        } catch (error) {
            console.error('Error:', error);
            throw error;
        }
    }

    const getPayments = async () => {
        try {
            const data = await apiService.fetchPaymentInfo(token);
            setPrices(data);
        } catch (error) {
            console.error('Error:', error);
            throw error;
        }
    }

    const getRequests = async () => {
        try {
            const data = await apiService.fetchRequests(token);
            setRequests(data);
        } catch (error) {
            console.error('Error:', error);
            throw error;
        }
    }

    const fetchPlants = async () => {
        try {
            const data = await apiService.fetchPlants(token);
            setPlants(data);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    useEffect(() => {
        getCurrentUser();
        fetchUserAddr(userId);
        getUsers();
        getAddresses();
        getPayments();
        getRequests();
        fetchPlants();
    }, []);

    const formatDate = (datetime) => new Date(datetime).toLocaleDateString();

    return (
        <>
            <SideMenu></SideMenu>
            <TopMenu user={currentUser}></TopMenu>


                <section className="intro">
                    <h1>Out of town? Find somebody to take care of your plants while you are away!</h1>
                </section>
                {/*make the active gig only available for people with business accounts*/}
                { currentUser && currentUser.account_type === 'business' ? (
                    <section className="active-gigs">
                        <h1>Active gigs </h1>
                        <span className="note">Business account only</span>
                        <div className="card-scroll">
                            { requests
                                .filter(request => request.status !== "completed")
                                .map((request, index) => {
                                    const plant = plants.find(p => p.id === request.display_plant_id);
                                    const creator = users.find(u => u.id === request.user_id);
                                    const creatorAddress = addresses.find(a => a.user_id === request.user_id);
                                    return (
                                        <div className="card-gig" key={index}>
                                            {plant && (
                                                <img className="gig-image" src={`${API_BASE_URL}/uploads/${plant.picture}`} alt="Plant" />
                                            )}
                                            <div className="gig-info">
                                                <p><strong>{formatDate(request.start_date)} → {formatDate(request.end_date)}</strong></p>
                                                {/*<p className="location-caption"> {request.pref_location}</p>*/}
                                                <p className="location-caption">📍 {creatorAddress.country}, {creatorAddress.city_town} </p>
                                                {creator && (
                                                    <Link
                                                        to={`/user/${creator.id}`}
                                                        key={creator.id}
                                                        style={{ textDecoration: 'none', color: 'inherit' }} // optional, so no underline and keep colors
                                                    >
                                                    <div className="creator-caption">
                                                        <img className="creator-pic" src={`${API_BASE_URL}/uploads/${creator.profile_pic}`} alt="User" />
                                                        <span>Created by {creator.name} {creator.surname}</span>
                                                    </div>
                                                    </Link>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })
                            }
                        </div>
                    </section>
                ) : null
                }
            {/*Content available for everyone*/}
            <main className="content">
                <section className="section">
                    <h1>Planters in your area</h1>
                    <div className="card-scroll">
                        {users
                            .filter(user => {
                                const matchingAddress = addresses.find(address =>
                                    address.user_id === user.id &&
                                    user.id !== currentUser.id &&
                                    user.account_type === 'business' &&
                                    address.city_town === currUserAddr.city_town
                                );
                                return matchingAddress !== undefined;
                            })
                            .map(user => {
                                const address = addresses.find(addr => addr.user_id === user.id);
                                const price = prices.find(price => price.user_id === user.id);
                                return (
                                    <Link
                                        to={`/user/${user.id}`}
                                        key={user.id}
                                        className="card-planter"
                                        style={{ textDecoration: 'none', color: 'inherit' }} // optional, so no underline and keep colors
                                    >
                                        <img
                                            className="planter-profile-pic"
                                            src={user.profile_pic ? `${API_BASE_URL}/uploads/${user.profile_pic}` : '/emptyPFP.jpg'}
                                            alt={`${user.name} ${user.surname}`}
                                            style={{ width: '100%', height: '160px', objectFit: 'cover', borderTopLeftRadius: '12px', borderTopRightRadius: '12px' }}
                                        />
                                        <div className="planter-info" style={{ padding: '12px' }}>
                                                <div className='left-info'>
                                                    <p>{user.name} {user.surname}</p>
                                                    {address && <p>{address.city_town}, {address.country}</p>}
                                                </div>
                                                {price && <p>€{price.daily_rate} / plant</p>}
                                        </div>
                                    </Link>
                                );
                            })
                        }
                    </div>
                </section>

                <section className="section">
                    <h1>Affordable deals</h1>
                    <div className="card-scroll">
                        {users
                            .filter(user => {
                                const price = prices.find(p => p.user_id === user.id);
                                return (
                                    user.account_type === "business" &&
                                    price &&
                                    price.daily_rate < 6 &&
                                    user.id !== currentUser.id
                                );
                            })
                            .map(user => {
                                const address = addresses.find(addr => addr.user_id === user.id);
                                const price = prices.find(p => p.user_id === user.id);
                                return (
                                    <Link
                                        to={`/user/${user.id}`}
                                        key={user.id}
                                        className="card-planter"
                                        style={{ textDecoration: 'none', color: 'inherit' }} // optional, so no underline and keep colors
                                    >
                                        <img
                                            className="planter-profile-pic"
                                            src={user.profile_pic ? `${API_BASE_URL}/uploads/${user.profile_pic}` : '/emptyPFP.jpg'}
                                            alt={`${user.name} ${user.surname}`}
                                            style={{ width: '100%', height: '160px', objectFit: 'cover', borderTopLeftRadius: '12px', borderTopRightRadius: '12px' }}
                                        />
                                        <div className="planter-info" style={{ padding: '12px' }}>
                                            <div className='left-info'>
                                                <p>{user.name} {user.surname}</p>
                                                {address && <p>{address.city_town}, {address.country}</p>}
                                            </div>
                                            {price && <p>€{price.daily_rate} / plant</p>}
                                        </div>
                                    </Link>
                                );
                            })}
                    </div>
                </section>
                <section className="section">
                    <h2>All offers</h2>
                    <div className="card-grid">
                        {users
                            .filter(user => user.account_type === "business" && user.id !== currentUser?.id)
                            .map(user => {
                                const address = addresses.find(addr => addr.user_id === user.id);
                                const price = prices.find(p => p.user_id === user.id);
                                return (
                                    <Link
                                        to={`/user/${user.id}`}
                                        key={user.id}
                                        className="card-planter"
                                        style={{ textDecoration: 'none', color: 'inherit' }} // optional, so no underline and keep colors
                                    >
                                        <img
                                            className="planter-profile-pic"
                                            src={user.profile_pic ? `${API_BASE_URL}/uploads/${user.profile_pic}` : '/emptyPFP.jpg'}
                                            alt={`${user.name} ${user.surname}`}
                                            style ={{ width: '100%', height: '160px', objectFit: 'cover', borderTopLeftRadius: '12px', borderTopRightRadius: '12px' }}
                                        />
                                        <div className="planter-info" style={{ padding: '12px' }}>
                                            <div className='left-info'>
                                                <p>{user.name} {user.surname}</p>
                                                {address && <p>{address.city_town}, {address.country}</p>}
                                            </div>
                                            {price && <p>€{price.daily_rate} / plant</p>}
                                        </div>
                                    </Link>
                                );
                            })}
                    </div>
                </section>
                {/*copyright*/}
                <footer className="footer">
                    <p>&copy; J. Dragutan 2025. All rights reserved.</p>
                </footer>
            </main>
        </>
    );
}

export default Homepage;
