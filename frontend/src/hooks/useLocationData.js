import { useState, useEffect } from 'react';
import { getLocations, getLocationData } from '../api/locationApi';

const useLocationData = () => {
    const [locations, setLocations] = useState([]);
    const [selectedState, setSelectedState] = useState('');
    const [selectedDistrict, setSelectedDistrict] = useState('');
    const [locationData, setLocationData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Fetch list of available locations on mount
    useEffect(() => {
        const fetchLocations = async () => {
            try {
                const response = await getLocations();
                setLocations(response.data);
            } catch (err) {
                console.error("Failed to fetch locations", err);
                // Fallback if API fails (maybe offline?)
                setError("Could not load location list");
            }
        };
        fetchLocations();
    }, []);

    // Fetch data when state/district changes
    useEffect(() => {
        if (selectedState && selectedDistrict) {
            setLoading(true);
            getLocationData(selectedState, selectedDistrict)
                .then(response => {
                    setLocationData(response.data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error("Failed to fetch location data", err);
                    setLocationData(null);
                    setLoading(false);
                });
        } else {
            setLocationData(null);
        }
    }, [selectedState, selectedDistrict]);

    return {
        locations,
        selectedState,
        setSelectedState,
        selectedDistrict,
        setSelectedDistrict,
        locationData,
        loading,
        error
    };
};

export default useLocationData;
