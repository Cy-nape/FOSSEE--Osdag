import React, { useState } from 'react';
import PageLayout from '../components/layout/PageLayout';
import Header from '../components/common/Header';
import Tabs from '../components/common/Tabs';
import Button from '../components/common/Button';

// Components
import TypeOfStructure from '../components/basicInputs/TypeOfStructure';
import LocationSelector from '../components/basicInputs/ProjectLocation/LocationSelector';
import LocationResults from '../components/basicInputs/ProjectLocation/LocationResults';
import CustomLoadingModal from '../components/basicInputs/ProjectLocation/CustomLoadingModal';
import GeometricDetails from '../components/basicInputs/GeometricDetails';
import MaterialInputs from '../components/basicInputs/MaterialInputs';
import ModifyGeometryModal from '../components/basicInputs/ModifyGeometryModal';
import AdditionalInputsPlaceholder from '../components/additionalInputs/AdditionalInputsPlaceholder';
import useGeometryAutoUpdate from '../hooks/useGeometryAutoUpdate';

// Hooks
import useLocationData from '../hooks/useLocationData';

const GroupDesign = () => {
    // --- High Level State ---
    const [structureType, setStructureType] = useState('highway');
    const [inputsDisabled, setInputsDisabled] = useState(false);

    // Location State
    const [locationMode, setLocationMode] = useState('select'); // 'select' or 'custom'
    const { locations, selectedState, setSelectedState, selectedDistrict, setSelectedDistrict, locationData, error: locError } = useLocationData();
    const [customData, setCustomData] = useState(null);
    const [isCustomModalOpen, setCustomModalOpen] = useState(false);

    // Geometry & Materials State
    const [geoValues, setGeoValues] = useState({
        span: '',
        width: '',
        skew: '',
        concreteGrade: '',
        steelGrade: ''
    });
    const [isGeoModalOpen, setGeoModalOpen] = useState(false);

    // Auto-update Hook Lifted Up for 3D View
    const geometryState = useGeometryAutoUpdate(geoValues.width || 7.5);

    // Sync hook width when input changes (optional, but good for consistency)
    // useEffect(() => {
    //    if (geoValues.width) geometryState.setCarriagewayWidth(parseFloat(geoValues.width));
    // }, [geoValues.width]); 
    // Actually, force sync might cause loops. Let's just default init.
    // Better: let the modal control the fine tuning, but we pass the width from basic inputs to init it?
    // The previous modal logic had useEffect to sync. We can keep that logic inside the modal 
    // OR just rely on the hook here. 
    // Implication: if I change width in Basic Inputs, does 'geometryState.carriagewayWidth' update?
    // Not automatically unless we call setCarriagewayWidth.
    // Let's add a useEffect here to sync width -> hook width.
    React.useEffect(() => {
        if (geoValues.width) {
            geometryState.setCarriagewayWidth(parseFloat(geoValues.width));
        }
    }, [geoValues.width]);

    // --- Handlers ---

    const handleStructureChange = (val) => {
        setStructureType(val);
        if (val === 'other') {
            setInputsDisabled(true);
        } else {
            setInputsDisabled(false);
        }
    };

    const handleGeoChange = (name, value) => {
        setGeoValues(prev => ({ ...prev, [name]: value }));
    };

    const handleCustomDataSave = (data) => {
        setCustomData(data);
    };

    // --- Render Functions ---

    const renderBasicInputs = () => (
        <div className="basic-inputs-container" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

            <TypeOfStructure value={structureType} onChange={handleStructureChange} />

            <div className="section-container">
                <h3>Project Location</h3>

                <div style={{ marginBottom: '10px' }}>
                    <label style={{ marginRight: '15px' }}>
                        <input
                            type="radio"
                            name="locMode"
                            checked={locationMode === 'select'}
                            onChange={() => setLocationMode('select')}
                            disabled={inputsDisabled}
                        /> Select Location
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="locMode"
                            checked={locationMode === 'custom'}
                            onChange={() => setLocationMode('custom')}
                            disabled={inputsDisabled}
                        /> Manual Entry
                    </label>
                </div>

                {locationMode === 'select' ? (
                    <>
                        <LocationSelector
                            locations={locations}
                            selectedState={selectedState}
                            setSelectedState={setSelectedState}
                            selectedDistrict={selectedDistrict}
                            setSelectedDistrict={setSelectedDistrict}
                            disabled={inputsDisabled}
                        />
                        {locError && <div className="error-msg">{locError}</div>}
                        <LocationResults data={locationData} />
                    </>
                ) : (
                    <div>
                        <Button onClick={() => setCustomModalOpen(true)} disabled={inputsDisabled}>
                            Enter Loading Parameters
                        </Button>
                        <LocationResults data={customData} />
                    </div>
                )}
            </div>

            <GeometricDetails
                values={geoValues}
                handleChange={handleGeoChange}
                disabled={inputsDisabled}
            />

            <div className="section-container">
                <Button onClick={() => setGeoModalOpen(true)} disabled={inputsDisabled || !geoValues.width}>
                    Modify Additional Geometry
                </Button>
                {!geoValues.width && <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>Enter Carriageway Width first</div>}
            </div>

            <MaterialInputs
                values={geoValues}
                handleChange={handleGeoChange}
                disabled={inputsDisabled}
            />

            {/* Modals */}
            <CustomLoadingModal
                isOpen={isCustomModalOpen}
                onClose={() => setCustomModalOpen(false)}
                onSave={handleCustomDataSave}
            />

            <ModifyGeometryModal
                isOpen={isGeoModalOpen}
                onClose={() => setGeoModalOpen(false)}
                {...geometryState}
            />

        </div>
    );

    const tabs = [
        { label: 'Basic Inputs', content: renderBasicInputs() },
        { label: 'Additional Inputs', content: <AdditionalInputsPlaceholder /> }
    ];

    // Check if critical details are entered to suggest "design active"
    const hasDetails = Boolean(geoValues.span && geoValues.width && Number(geoValues.span) > 0 && Number(geoValues.width) > 0);

    return (
        <div className="group-design-page" style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Header />
            <div style={{ flex: 1, overflow: 'hidden' }}>
                <PageLayout
                    leftContent={<Tabs tabs={tabs} />}
                    rightContentProps={{ hasDetails }}
                />
            </div>
        </div>
    );
};

export default GroupDesign;
