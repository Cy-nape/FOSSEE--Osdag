import React, { useEffect } from 'react';
import CustomModal from '../common/Modal';
import Input from '../common/Input';
import Button from '../common/Button';


const ModifyGeometryModal = ({
    isOpen, onClose,
    carriagewayWidth, setCarriagewayWidth,
    deckOverhang, setDeckOverhang,
    girderSpacing, setGirderSpacing,
    numGirders
}) => {
    // Props are now passed from parent


    return (
        <CustomModal isOpen={isOpen} onRequestClose={onClose} title="Modify Additional Geometry">
            <div style={{ display: 'grid', gap: '15px' }}>
                <p><strong>Auto-Calculation:</strong> (Width + 5 - Overhang) / Spacing = Girders</p>

                <Input
                    label="Carriageway Width (m) [Read Only]"
                    value={carriagewayWidth}
                    disabled={true}
                />

                <div style={{ fontSize: '0.9em', color: '#666', marginBottom: '10px' }}>
                    Overall Width = {parseFloat(carriagewayWidth) + 5} m
                </div>

                <Input
                    label="Deck Overhang (Total) (m)"
                    type="number"
                    step="0.1"
                    value={deckOverhang}
                    onChange={(e) => setDeckOverhang(e.target.value)}
                />

                <Input
                    label="Girder Spacing (m)"
                    type="number"
                    step="0.1"
                    value={girderSpacing}
                    onChange={(e) => setGirderSpacing(e.target.value)}
                />

                <Input
                    label="No. of Girders"
                    type="number"
                    value={numGirders}
                    onChange={(e) => setNumGirders(e.target.value)}
                />

                {/* Constraint warnings */}
                {(parseFloat(deckOverhang) >= (parseFloat(carriagewayWidth) + 5)) && (
                    <div className="error-msg">Error: Overhang must be less than overall width.</div>
                )}
                {(parseFloat(girderSpacing) >= (parseFloat(carriagewayWidth) + 5)) && (
                    <div className="error-msg">Error: Spacing must be less than overall width.</div>
                )}

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                    <Button onClick={onClose} style={{ background: '#666' }}>Close</Button>
                </div>
            </div>
        </CustomModal>
    );
};

export default ModifyGeometryModal;
