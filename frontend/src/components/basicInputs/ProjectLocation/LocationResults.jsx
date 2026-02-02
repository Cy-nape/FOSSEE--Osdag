import React from 'react';

const LocationResults = ({ data }) => {
    if (!data) return null;

    return (
        <div className="location-results" style={{ marginTop: '15px', padding: '10px', background: '#e8f5e9', border: '1px solid #c8e6c9', borderRadius: '4px' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#2e7d32' }}>Loading Parameters (Green = Auto-loaded)</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', color: '#1b5e20', fontWeight: '500' }}>
                {data.wind && (
                    <div>Basic Wind Speed: {data.wind.basic_wind_speed} m/s</div>
                )}
                {data.seismic && (
                    <div>Seismic Zone: {data.seismic.zone} (Z={data.seismic.zone_factor})</div>
                )}
                {data.temperature && (
                    <div>Temp (Min/Max): {data.temperature.min_temp}°C / {data.temperature.max_temp}°C</div>
                )}
            </div>
        </div>
    );
};

export default LocationResults;
