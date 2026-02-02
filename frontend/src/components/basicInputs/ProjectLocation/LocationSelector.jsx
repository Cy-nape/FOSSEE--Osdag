import React, { useEffect } from 'react';
import Select from '../../common/Select';

const LocationSelector = ({ locations, selectedState, setSelectedState, selectedDistrict, setSelectedDistrict, disabled }) => {
    const stateOptions = locations.map(l => ({ value: l.state, label: l.state }));

    const currentLoc = locations.find(l => l.state === selectedState);
    const districtOptions = currentLoc
        ? currentLoc.districts.map(d => ({ value: d, label: d }))
        : [];

    return (
        <div className="location-selector" style={{ opacity: disabled ? 0.5 : 1, pointerEvents: disabled ? 'none' : 'auto' }}>
            <Select
                label="State"
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                options={stateOptions}
                disabled={disabled}
            />
            <Select
                label="District"
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                options={districtOptions}
                disabled={!selectedState || disabled}
            />
        </div>
    );
};

export default LocationSelector;
