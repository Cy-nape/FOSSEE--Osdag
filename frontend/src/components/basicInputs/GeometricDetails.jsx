import React, { useEffect } from 'react';
import Input from '../common/Input';
import useValidation from '../../hooks/useValidation';

const GeometricDetails = ({ values, handleChange, disabled }) => {
    const { errors, validate } = useValidation();

    // Validate on change
    const handleInput = (e) => {
        const { name, value } = e.target;
        handleChange(name, value);

        let rules = {};
        let customError = "";

        if (name === 'span') {
            // Strict range 20-45
            const val = parseFloat(value);
            if (val < 20 || val > 45) {
                customError = "Outside the software range.";
            }
        }

        if (name === 'width') rules = { min: 4.25, max: 24, required: true };

        let error = "";
        // Use custom error for span if exists, otherwise standard validate
        if (customError) {
            // We need to set error manually or mock validate return. 
            // Since useValidation sets state, we might need a way to set custom error there 
            // OR just display local custom error. 
            // But 'errors' prop comes from useValidation. 
            // For now, let's use the 'validate' function if possible, but it seems generic.
            // We'll pass a custom message handling trick or bypass 'validate' for specific messages if strict.
        }

        validate(name, value, rules);
    };

    return (
        <div className="section-container">
            <h3>Geometric Details</h3>
            <Input
                label="Span (m) [20 - 45]"
                name="span"
                type="number"
                value={values.span}
                onChange={handleInput}
                // Custom override for specific error message logic if 'validate' is too generic
                error={
                    (values.span && (parseFloat(values.span) < 20 || parseFloat(values.span) > 45))
                        ? "Outside the software range."
                        : errors.span
                }
                disabled={disabled}
            />
            <Input
                label="Carriageway Width (m) [>= 4.25, < 24]"
                name="width"
                type="number"
                value={values.width}
                onChange={handleInput}
                error={errors.width}
                disabled={disabled}
            />

            <div className="form-group">
                <label className="form-label">Footpath</label>
                <select
                    className="form-select"
                    name="footpath"
                    value={values.footpath || 'None'}
                    onChange={handleInput}
                    disabled={disabled}
                >
                    <option value="None">None</option>
                    <option value="Single-sided">Single-sided</option>
                    <option value="Both">Both</option>
                </select>
            </div>

            <Input
                label="Skew Angle (deg)"
                name="skew"
                type="number"
                value={values.skew}
                onChange={handleInput}
                disabled={disabled}
            />
            {values.skew && Math.abs(parseFloat(values.skew)) > 15 && (
                <div style={{ color: 'orange', fontSize: '12px', marginTop: '4px' }}>
                    IRC 24 (2010) requires detailed analysis
                </div>
            )}
        </div>
    );
};

export default GeometricDetails;
