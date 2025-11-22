import "./createPlantForm.css";
import { useState } from "react";
import apiService from "../services/apiService.js";
import {useNavigate} from "react-router-dom";

//separate component for the create plant form modal

export default function CreatePlantForm({ onClose }) {
    const [formData, setFormData] = useState({
        name: "",
        species: "",
        water_times: "",
        unit: "day",
        amount: 1, // <- changed from string to number
        other: "",
    });
    const [picture, setPicture] = useState(null);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleFileChange = (e) => {
        setPicture(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const userId = localStorage.getItem("userId");
        if (!userId) {
            setError("User ID missing. Please log in again.");
            return;
        }

        try {
            const plantData = {
                ...formData,
                water_times: parseInt(formData.water_times),
                amount: parseInt(formData.amount),
                user_id: parseInt(userId),
                picture: picture || null
            };

            await apiService.createNewPlant(plantData);
            onClose(); // Close modal on success

        } catch (err) {
            setError("Failed to create plant.");
            console.error(err);
        }
    };

    return (
        <div className="create-plant-modal-overlay">
            <section className="create-plant-form">
                <button className="close-btn" onClick={onClose}>✖</button>
                <form onSubmit={handleSubmit}>
                    <h2>Create New Plant</h2>

                    <label>
                        Name:
                        <input
                            type="text"
                            name="name"
                            placeholder="Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Species:
                        <input
                            type="text"
                            name="species"
                            placeholder="Species"
                            value={formData.species}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <div className="inline-field-group">
                        <label>
                            Water Times:
                            <input
                                type="number"
                                name="water_times"
                                placeholder="e.g. 1"
                                value={formData.water_times}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <label className="unit-label">
                            <select
                                name="unit"
                                value={formData.unit}
                                onChange={handleChange}
                                required
                            >
                                <option value="day">day</option>
                                <option value="week">week</option>
                                <option value="month">month</option>
                                <option value="year">year</option>
                            </select>
                        </label>

                        <label>
                            Amount:
                            <div className="plant-droplets">
                                {[1, 2, 3, 4, 5].map((n) => (
                                    <div
                                        key={n}
                                        className={`droplet-shape ${formData.amount >= n ? "filled" : ""}`}
                                        onClick={() => setFormData((prev) => ({ ...prev, amount: n }))}
                                        style={{ cursor: "pointer" }}
                                        title={`${n} droplet${n > 1 ? "s" : ""}`}
                                    />
                                ))}
                            </div>
                        </label>
                    </div>



                    <label>
                        Other Care Instructions:
                        <textarea
                            name="other"
                            value={formData.other}
                            onChange={handleChange}
                            placeholder="e.g. Keep in sunlight..."
                        />
                    </label>

                    <label>
                        Picture:
                        <input
                            type="file"
                            name="picture"
                            accept="image/*"
                            onChange={handleFileChange}
                        />
                    </label>

                    {error && <p style={{ color: "red" }}>{error}</p>}

                    <button type="submit" className="submit-btn">Create Plant</button>
                </form>
            </section>
        </div>
    );
}
