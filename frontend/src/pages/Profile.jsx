import { useEffect, useState } from 'react';
import apiService from '../services/apiService.js';
import userApi from "../services/userApi.js";
import SideMenu from "../components/SideMenu.jsx";
import TopMenu from "../components/TopMenu.jsx";
import './Profile.css';
import CreatePlantForm from "../components/createPlantForm.jsx";
import CreateRequestForm from "../components/CreateRequestForm.jsx";
import {API_BASE_URL} from "../services/apiConfig.js";

function Profile() {
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');
    const [currUserAddr, setCurrUserAddr] = useState({});

    const [user, setUser] = useState(null);
    const [userPlants, setUserPlants] = useState([]);
    const [userRequests, setUserRequests] = useState([]);
    const [activeTab, setActiveTab] = useState('plants');
    const [pfpSrc, setPfpSrc] = useState('/emptyPFP.jpg'); // Default profile picture
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [showRequestForm, setShowRequestForm] = useState(false);
    const [editingRequest, setEditingRequest] = useState(null);

    const formatDisplayDate = (dateString) => {
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const fetchRequests = async () => {
        try {
            const data = await apiService.fetchRequests(token);
            const filtered = data.filter(request => request.user_id === Number(userId));
            setUserRequests(filtered);
        } catch (error) {
            console.error("Error fetching requests:", error);
        }
    };

    const fetchPlants = async () => {
        try {
            const data = await apiService.fetchPlants(token);

            // Filter plants where user_id matches current user's id
            const userPlantsFiltered = data.filter(plant => plant.user_id === user.id);
            setUserPlants(userPlantsFiltered);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchUser = async () => {
        try {
            const token = localStorage.getItem('token');
            const data = await userApi.fetchCurrentUser(token);
            setUser(data);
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
    useEffect(() => {
        fetchUser();
        fetchUserAddr(userId);
        fetchRequests();
    }, []);

    useEffect(() => {
        if (user) {
            fetchPlants();
            user?.profile_pic
                ? setPfpSrc(`${API_BASE_URL}/uploads/${user.profile_pic}`)
                : '/emptyPFP.jpg';
        }
    }, [user]);

    return (
        <div>
            <SideMenu></SideMenu>
            <TopMenu user={user}></TopMenu>
                {user ? (
                    <section className="profile-info">
                        <img
                            src={pfpSrc}
                            alt="pfp"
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
                    <p>Loading...</p>
                )}

            <section className="profile-menu">
                <button
                    className={`profile-subpage-menu ${activeTab === 'plants' ? 'active' : ''}`}
                    onClick={() => setActiveTab('plants')}
                >
                    <p>My plants</p>
                </button>
                <button
                    className={`profile-subpage-menu ${activeTab === 'requests' ? 'active' : ''}`}
                    onClick={() => setActiveTab('requests')}
                >
                    <p>My requests</p>
                </button>
            </section>
            <main>

                {activeTab === 'plants' ? (
                    // plants tab
                    <div className='content-plants'>

                        <div className='create-new-plant card' onClick={() => setShowCreateForm(true)}>
                            <p>+ Create new plant</p>
                            <img src='/plant1.png'></img>
                        </div>
                        {/* Plants content */}{userPlants.map(plant => (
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
                                    <button
                                        className="delete-btn"
                                        onClick={async () => {
                                            const confirmDelete = window.confirm(`Are you sure you want to delete "${plant.name}"?`);
                                            if (confirmDelete) {
                                                try {
                                                    await apiService.deletePlant(plant.id); // You may need to pass token/plantId depending on how you wrote it
                                                    fetchPlants(); // Refresh the list
                                                } catch (err) {
                                                    console.error("Failed to delete plant:", err);
                                                    alert("Error deleting plant.");
                                                }
                                            }
                                        }}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                    </div>
                ) : (
                    // request tab
                    <div className='content requests'>
                        <button className="styled-button" onClick={() => setShowRequestForm(true)}> + Create New Request</button>
                        {userRequests.length === 0 ? (
                            <p>You have no requests.</p>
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
                                                <div className="request-actions">
                                                    <button
                                                        className="btn btn-edit"
                                                        onClick={() => setEditingRequest(request)}
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        className="btn btn-delete"
                                                        onClick={async () => {
                                                            if (window.confirm('Are you sure you want to delete this request?')) {
                                                                try {
                                                                    await apiService.deleteRequest(request.id);
                                                                    fetchRequests();
                                                                } catch (err) {
                                                                    alert('Failed to delete request');
                                                                }
                                                            }
                                                        }}
                                                    >
                                                        Delete
                                                    </button>
                                                    <button
                                                        className="btn btn-complete"
                                                        onClick={async () => {
                                                            try {
                                                                const formatDate = (dateString) => {
                                                                    return new Date(dateString).toISOString().split('T')[0];
                                                                };

                                                                await apiService.updateRequest(request.id, {
                                                                    ...request,
                                                                    creation_date: formatDate(request.creation_date),
                                                                    start_date: formatDate(request.start_date),
                                                                    end_date: formatDate(request.end_date),
                                                                    status: 'COMPLETED'
                                                                });
                                                                fetchRequests();
                                                            } catch (err) {
                                                                alert('Failed to complete request');
                                                            }
                                                        }}
                                                    >
                                                        ✓
                                                    </button>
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
                                                    <p><strong>From:</strong> {request.start_date}</p>
                                                    <p><strong>To:</strong> {request.end_date}</p>
                                                </div>
                                                <div className="request-actions">
                                                    <button
                                                        className="btn btn-delete"
                                                        onClick={async () => {
                                                            if (window.confirm('Are you sure you want to delete this request?')) {
                                                                try {
                                                                    await apiService.deleteRequest(request.id);
                                                                    fetchRequests();
                                                                } catch (err) {
                                                                    alert('Failed to delete request');
                                                                }
                                                            }
                                                        }}
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </li>
                                        ))}
                                </ul>
                            </div>
                        )}
                        {/*modal overlay windows*/}
                        {editingRequest && (
                            <CreateRequestForm
                                userId={Number(userId)}
                                userPlants={userPlants}
                                initialData={editingRequest}
                                onClose={() => setEditingRequest(null)}
                                onSubmit={async (requestData) => {
                                    try {
                                        await apiService.updateRequest(editingRequest.id, requestData);
                                        await fetchRequests();
                                        setEditingRequest(null);
                                        alert("Request updated!");
                                    } catch (err) {
                                        alert("Failed to update request.");
                                    }
                                }}
                            />
                        )}
                    </div>
                )}
            </main>
            {showCreateForm && (
                <CreatePlantForm
                    onClose={() => {
                        setShowCreateForm(false);
                        fetchPlants();
                    }}
                />
            )}
            {showRequestForm && (
                <CreateRequestForm
                    userId={Number(userId)}
                    userPlants={userPlants}
                    onClose={() => setShowRequestForm(false)}
                    onSubmit={async (requestData) => {
                        try {
                            await apiService.createNewRequest(requestData);
                            await fetchRequests(); // Refresh list
                            alert("Request created!");
                        } catch (err) {
                            alert("Failed to create request.");
                        }
                    }}
                />
            )}
        </div>
    );
}

export default Profile;