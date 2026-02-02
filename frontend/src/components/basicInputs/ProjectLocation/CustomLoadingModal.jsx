import React, { useState } from 'react';
import CustomModal from '../../common/Modal';
import Input from '../../common/Input';
import Button from '../../common/Button';

const CustomLoadingModal = ({ isOpen, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        windSpeed: '',
        seismicZone: '',
        zoneFactor: '',
        maxTemp: '',
        minTemp: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = () => {
        // Format data to match API structure
        const structuredData = {
            wind: { basic_wind_speed: formData.windSpeed },
            seismic: { zone: formData.seismicZone, zone_factor: formData.zoneFactor },
            temperature: { min_temp: formData.minTemp, max_temp: formData.maxTemp }
        };
        onSave(structuredData);
        onClose();
    };

    return (
        <CustomModal isOpen={isOpen} onRequestClose={onClose} title="Custom Loading Parameters">
            <div style={{ display: 'grid', gap: '10px' }}>
                <Input label="Basic Wind Speed (m/s)" name="windSpeed" value={formData.windSpeed} onChange={handleChange} />
                <Input label="Seismic Zone" name="seismicZone" value={formData.seismicZone} onChange={handleChange} />
                <Input label="Zone Factor" name="zoneFactor" value={formData.zoneFactor} onChange={handleChange} />
                <Input label="Max Temperature (°C)" name="maxTemp" value={formData.maxTemp} onChange={handleChange} />
                <Input label="Min Temperature (°C)" name="minTemp" value={formData.minTemp} onChange={handleChange} />
                <Button onClick={handleSave} style={{ marginTop: '10px' }}>Apply Parameters</Button>
            </div>
        </CustomModal>
    );
};

export default CustomLoadingModal;
