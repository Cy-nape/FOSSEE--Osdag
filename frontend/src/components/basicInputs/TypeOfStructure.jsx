import React from 'react';
import Select from '../common/Select';
import '../../styles/forms.css';

const TypeOfStructure = ({ value, onChange }) => {
    const options = [
        { value: 'highway', label: 'Highway Bridge' },
        { value: 'railway', label: 'Railway Bridge' },
        { value: 'other', label: 'Other' }
    ];

    const handleSelect = (e) => {
        onChange(e.target.value);
    };

    return (
        <div className="section-container">
            <h3>Type of Structure</h3>
            <Select
                label="Select Structure Type"
                name="structureType"
                value={value}
                onChange={handleSelect}
                options={options}
            />
            {value === 'other' && (
                <div style={{ color: 'orange', marginTop: '10px' }}>
                    Warning: Custom structures may require manual validation. Inputs are disabled.
                </div>
            )}
        </div>
    );
};

export default TypeOfStructure;
