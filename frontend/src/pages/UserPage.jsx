import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import SideMenu from "../components/SideMenu.jsx";
import TopMenu from "../components/TopMenu.jsx";
import apiService from '../services/apiService.js';
import userApi from "../services/userApi.js";
import './Profile.css';
import {API_BASE_URL} from "../services/apiConfig.js";
// other user's profile page, static, current user has no right to edit anyone else's profile
function UserPage() {
    const { id } = useParams(); // get user id from URL param
    const token = localStorage.getItem('token');
    const [currUserAddr, setCurrUserAddr] = useState({});
    const [user, setUser] = useState(null);
    const [userPlants, setUserPlants] = useState([]);
    const [userRequests, setUserRequests] = useState([]);
    const [pfpSrc, setPfpSrc] = useState('/emptyPFP.jpg'); // Default profile picture
    const [activeTab, setActiveTab] = useState('plants');

    const formatDisplayDate = (dateString) => {
        return new Date(dateString).toISOString().split('T')[0];
    };

    const fetchUser = async () => {
        try {
            const data = await userApi.fetchUser(token, id); // fetch user by id
            setUser(data);
        } catch (error) {
            console.error('Error fetching user:', error);
        }
    };

    const fetchUserAddr = async (userId) => {
        try {
            const data = await userApi.fetchUserAddress(token, userId);
            setCurrUserAddr(data);
        } catch (error) {
            console.error('Error fetching user address:', error);
        }
    };

    const fetchPlants = async () => {
        try {
            const data = await apiService.fetchPlants(token);
            const filteredPlants = data.filter(plant => plant.user_id === Number(id));
            setUserPlants(filteredPlants);
        } catch (error) {
            console.error('Error fetching plants:', error);
        }
    };

    const fetchRequests = async () => {
        try {
            const data = await apiService.fetchRequests(token);
            const filteredRequests = data.filter(request => request.user_id === Number(id));
            setUserRequests(filteredRequests);
        } catch (error) {
            console.error('Error fetching requests:', error);
        }
    };

    useEffect(() => {
        fetchUser();
        fetchUserAddr(id);
        fetchPlants();
        fetchRequests();
    }, [id]);

    useEffect(() => {
        if (user?.profile_pic) {
            setPfpSrc(`https://cc241051-10696.node.fhstp.cc/uploads/${user.profile_pic}`);
        } else {
            setPfpSrc('/emptyPFP.jpg');
        }
    }, [user]);

    return (
        <div>
            <SideMenu />
            <TopMenu user={user} />

            {user ? (
                <section className="profile-info">
                    <img
                        src={pfpSrc}
                        alt="Profile"
                        className="profile-icon-big"
                    />
                    <div className='profile-info-text'>
                        <div>
                            <h1>{user.name} {user.surname}</h1>
                            <p>{user.bio}</p>
                        </div>
                        <div>
                            <h1>Location</h1>
                            <p>{currUserAddr.country}, {currUserAddr.city_town}</p>
                        </div>
                    </div>
                </section>
            ) : (
                <p>Loading user info...</p>
            )}

            <section className="profile-menu">
                <button
                    className={`profile-subpage-menu ${activeTab === 'plants' ? 'active' : ''}`}
                    onClick={() => setActiveTab('plants')}
                >
                    <p>Plants</p>
                </button>
                <button
                    className={`profile-subpage-menu ${activeTab === 'requests' ? 'active' : ''}`}
                    onClick={() => setActiveTab('requests')}
                >
                    <p>Requests</p>
                </button>
            </section>

            <main>
                {activeTab === 'plants' ? (
                    <div className='content-plants'>
                        {userPlants.length === 0 ? (
                            <p>This user has no plants listed.</p>
                        ) : (
                            userPlants.map(plant => (
                                <div key={plant.id} className="plant card">
                                    <img
                                        className="plant-picture"
                                        src={`${API_BASE_URL}/uploads/${plant.picture}`}
                                        alt={plant.name}
                                    />
                                    <div className="plant-details">
                                        <h3>{plant.name}</h3>
                                        <div className="plant-droplets">
                                            {[1, 2, 3, 4, 5].map(i => (
                                                <div
                                                    key={i}
                                                    className={`droplet-shape ${i <= plant.amount ? 'filled' : 'empty'}`}
                                                />
                                            ))}
                                        </div>
                                        <p className="plant-species">{plant.species}</p>
                                        <p className="plant-watering">
                                            <strong>{plant.water_times} times</strong> / <span>{plant.unit}</span>
                                        </p>
                                        <div className="plant-bottom-row">
                                            <p className="plant-description">{plant.other || "No notes."}</p>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                ) : (
                    <div className='content requests'>
                        {userRequests.length === 0 ? (
                            <p>This user has no requests.</p>
                        ) : (
                            <div>
                                <h2>Active Requests</h2>
                                <ul className="request-list">
                                    {userRequests
                                        .filter(request => request.status !== 'completed')
                                        .map(request => (
                                            <li key={request.id} className="request-card">
                                                <div className="request-info">
                                                    <p><strong>From:</strong> {formatDisplayDate(request.start_date)}</p>
                                                    <p><strong>Till:</strong> {formatDisplayDate(request.end_date)}</p>
                                                </div>
                                            </li>
                                        ))}
                                </ul>

                                <h2>Past Requests</h2>
                                <ul className="request-list">
                                    {userRequests
                                        .filter(request => request.status === 'completed')
                                        .map(request => (
                                            <li key={request.id} className="request-card">
                                                <div className="request-info">
                                                    <p><strong>From:</strong> {formatDisplayDate(request.start_date)}</p>
                                                    <p><strong>Till:</strong> {formatDisplayDate(request.end_date)}</p>
                                                </div>
                                            </li>
                                        ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}

export default UserPage;