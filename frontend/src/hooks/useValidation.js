import { useState } from 'react';

const useValidation = () => {
    const [errors, setErrors] = useState({});

    const validate = (name, value, rules) => {
        let error = "";

        if (rules.required && !value) {
            error = "This field is required";
        } else if (value) {
            const num = parseFloat(value);
            if (rules.min !== undefined && num < rules.min) {
                error = `Value must be >= ${rules.min}`;
            }
            if (rules.max !== undefined && num > rules.max) {
                error = `Value must be <= ${rules.max}`;
            }
        }

        setErrors(prev => ({ ...prev, [name]: error }));
        return error;
    };

    return { errors, validate, setErrors };
};

export default useValidation;
