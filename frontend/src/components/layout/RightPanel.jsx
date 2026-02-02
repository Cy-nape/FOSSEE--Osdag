
import ReferenceTables from './ReferenceTables';

const RightPanel = ({ hasDetails }) => {
    return (
        <div className="right-panel">
            <h3>Bridge Design Reference</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}>
                {/* Bridge Diagram Section */}
                <div className="section-container" style={{ padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', transition: 'all 0.5s ease' }}>
                    <h4 style={{ margin: '0 0 12px 0', alignSelf: 'flex-start' }}>Cross-Section Diagram</h4>

                    {hasDetails ? (
                        <div style={{
                            width: '100%',
                            background: 'white',
                            borderRadius: '8px',
                            overflow: 'hidden',
                            border: '1px solid #e5e7eb',
                            boxShadow: 'var(--shadow-sm)',
                            animation: 'fadeIn 0.8s ease-out'
                        }}>
                            <img
                                src="/bridge_diagram.png"
                                alt="Bridge Cross Section"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>
                    ) : (
                        <div style={{
                            width: '100%',
                            height: '200px',
                            background: '#f9f9f9',
                            border: '2px dashed #ccc',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#9ca3af',
                            textAlign: 'center',
                            padding: '20px'
                        }}>
                            <p>Enter Span & Width in Geometric Details<br />to generate Bridge Diagram</p>
                        </div>
                    )}
                </div>

                {/* Reference Tables Section */}
                <div className="section-container" style={{ padding: '16px' }}>
                    <ReferenceTables />
                </div>
            </div>
        </div>
    );
};

export default RightPanel;
