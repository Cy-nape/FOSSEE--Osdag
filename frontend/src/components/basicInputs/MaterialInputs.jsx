import React from 'react';
import Select from '../common/Select';

const MaterialInputs = ({ values, handleChange, disabled }) => {
    const concreteOptions = [
        { value: 'M25', label: 'M25' },
        { value: 'M30', label: 'M30' },
        { value: 'M35', label: 'M35' },
        { value: 'M40', label: 'M40' },
        { value: 'M45', label: 'M45' },
        { value: 'M50', label: 'M50' },
        { value: 'M55', label: 'M55' },
        { value: 'M60', label: 'M60' }
    ];

    const steelOptions = [
        { value: 'E250', label: 'E250' },
        { value: 'E350', label: 'E350' },
        { value: 'E450', label: 'E450' }
    ];

    return (
        <div className="section-container">
            <h3>Material Properties</h3>
            <Select
                label="Grade of Deck Concrete"
                name="concreteGrade"
                value={values.concreteGrade}
                onChange={(e) => handleChange('concreteGrade', e.target.value)}
                options={concreteOptions}
                disabled={disabled}
            />
            <Select
                label="Grade of Girder Steel"
                name="steelGrade"
                value={values.steelGrade}
                onChange={(e) => handleChange('steelGrade', e.target.value)}
                options={steelOptions}
                disabled={disabled}
            />
            <Select
                label="Grade of Cross Bracing Steel"
                name="crossBracingGrade"
                value={values.crossBracingGrade}
                onChange={(e) => handleChange('crossBracingGrade', e.target.value)}
                options={steelOptions}
                disabled={disabled}
            />
        </div>
    );
};

export default MaterialInputs;
