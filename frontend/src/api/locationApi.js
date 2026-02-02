import axiosClient from './axiosClient';

export const getLocations = () => {
    return axiosClient.get('/locations/');
};

export const getLocationData = (state, district) => {
    return axiosClient.get(`/location-data/?state=${state}&district=${district}`);
};

export const validateGeometry = (data) => {
    return axiosClient.post('/validate-geometry/', data);
};
