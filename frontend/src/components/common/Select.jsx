import React from 'react';
import '../../styles/forms.css';

const Select = ({ label, options, value, onChange, error, disabled, name, ...props }) => {
    return (
        <div className="form-group">
            {label && <label className="form-label">{label}</label>}
            <select
                name={name}
                className="form-select"
                value={value}
                onChange={onChange}
                disabled={disabled}
                {...props}
            >
                <option value="">Select...</option>
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
            {error && <div className="error-msg">{error}</div>}
        </div>
    );
};

export default Select;
