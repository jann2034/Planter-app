import { useState } from 'react';
import './CreateRequestForm.css';
//separate component for the create request form modal
export default function CreateRequestForm({ userId, userPlants, onClose, onSubmit, initialData }) {
    // Format dates for initial form state
    const formatDate = (dateString) => {
        if (!dateString) return '';
        return new Date(dateString).toISOString().split('T')[0];
    };

    const [form, setForm] = useState({
        creation_date: formatDate(initialData?.creation_date) || new Date().toISOString().split('T')[0],
        start_date: formatDate(initialData?.start_date) || '',
        end_date: formatDate(initialData?.end_date) || '',
        pref_location: initialData?.pref_location || '',
        display_plant_id: initialData?.display_plant_id || '',
        other: initialData?.other || '',
        status: initialData?.status || 'pending'
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const requestData = {
            ...form,
            user_id: userId,
            // Ensure dates are in YYYY-MM-DD format
            creation_date: formatDate(form.creation_date),
            start_date: formatDate(form.start_date),
            end_date: formatDate(form.end_date),
            status: initialData?.status,
        };
        await onSubmit(requestData);
        onClose();
    };

    const buttonText = initialData ? 'Update Request' : 'Create Request';

    return (
        <div className="request-overlay">
            <div className="request-modal">
                <button className="close-btn" onClick={onClose}>✖</button>
                <form onSubmit={handleSubmit}>
                    <label>
                        Start Date:
                        <input
                            type="date"
                            name="start_date"
                            value={form.start_date}
                            onChange={handleChange}
                            required
                        />
                    </label>
                    <label>
                        End Date:
                        <input
                            type="date"
                            name="end_date"
                            value={form.end_date}
                            onChange={handleChange}
                            required
                        />
                    </label>
                    <label>
                        Preferred Location:
                        <select
                            name="pref_location"
                            value={form.pref_location}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select location</option>
                            <option value="plant-sitter location">Plant-sitter location</option>
                            <option value="plant-owner location">Plant-owner location</option>
                        </select>
                    </label>
                    <label>
                        Display Plant:
                        <select
                            name="display_plant_id"
                            value={form.display_plant_id}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select a plant</option>
                            {userPlants.map(plant => (
                                <option key={plant.id} value={plant.id}>{plant.name}</option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Other Info:
                        <textarea
                            name="other"
                            value={form.other}
                            onChange={handleChange}
                        ></textarea>
                    </label>
                    <button className='submit' type="submit">{buttonText}</button>
                </form>
            </div>
        </div>
    );
}