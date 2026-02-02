import React, { useState } from 'react';
import '../../styles/layout.css';
import referenceData from '../../data/referenceData.json';
import { Search } from 'lucide-react';

const ReferenceTables = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTables = referenceData.tables.map(table => {
        if (!searchTerm) return table;

        // Filter rows that match the search term
        const filteredRows = table.rows.filter(row =>
            row.some(cell => String(cell).toLowerCase().includes(searchTerm.toLowerCase()))
        );

        // Return table only if it has matching rows (or if we want to show empty tables, but better to show matches)
        return {
            ...table,
            rows: filteredRows
        };
    }).filter(table => table.rows.length > 0);

    return (
        <div className="reference-tables">
            <h4 style={{ color: 'var(--text-secondary)', marginTop: '20px', marginBottom: '10px' }}>Design Reference Data</h4>

            {/* Search Input for Data */}
            <div style={{ position: 'relative', marginBottom: '20px' }}>
                <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                <input
                    type="text"
                    placeholder="Search city, station, or value..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '10px 10px 10px 40px',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        fontSize: '0.95rem'
                    }}
                />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                {filteredTables.length > 0 ? (
                    filteredTables.map((table, index) => (
                        <div key={index} className="table-container">
                            <h5 style={{
                                margin: '0 0 12px 0',
                                color: 'var(--primary-color)',
                                fontWeight: 600,
                                borderLeft: '4px solid var(--primary-color)',
                                paddingLeft: '8px'
                            }}>
                                {table.title}
                            </h5>
                            <div style={{ overflowX: 'auto', maxHeight: '400px', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                                    <thead style={{ position: 'sticky', top: 0, backgroundColor: '#f3f4f6', zIndex: 1 }}>
                                        <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                                            {table.headers.map((header, hIndex) => (
                                                <th key={hIndex} style={{ padding: '12px', textAlign: 'left', fontWeight: 600, whiteSpace: 'nowrap' }}>
                                                    {header}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {table.rows.map((row, rIndex) => (
                                            <tr key={rIndex} style={{ borderBottom: '1px solid #f9fafb', backgroundColor: rIndex % 2 === 0 ? 'white' : '#fcfcfc' }}>
                                                {row.map((cell, cIndex) => (
                                                    <td key={cIndex} style={{ padding: '10px 12px', borderRight: '1px solid #f3f4f6' }}>
                                                        {cell}
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ))
                ) : (
                    <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
                        No matching data found.
                    </div>
                )}
            </div>
        </div>
    );
};

export default ReferenceTables;
