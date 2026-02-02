import React from 'react';
import '../../styles/forms.css';

const Input = ({ label, type = "text", value, onChange, error, disabled, name, ...props }) => {
    return (
        <div className="form-group">
            {label && <label className="form-label" htmlFor={name}>{label}</label>}
            <input
                id={name}
                name={name}
                type={type}
                className={`form-input ${error ? 'input-error' : ''}`}
                value={value}
                onChange={onChange}
                disabled={disabled}
                aria-invalid={!!error}
                aria-describedby={error ? `${name}-error` : undefined}
                {...props}
            />
            {error && <div id={`${name}-error`} className="error-msg" role="alert">{error}</div>}
        </div>
    );
};

export default Input;
