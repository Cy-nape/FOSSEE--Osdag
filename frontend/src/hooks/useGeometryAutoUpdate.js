import { useState, useEffect } from 'react';
import { calculateGirders } from '../utils/geometryMath';

const useGeometryAutoUpdate = (initialCarriagewayWidth = 7.5) => {
    // State
    const [carriagewayWidth, setCarriagewayWidth] = useState(initialCarriagewayWidth);
    const [deckOverhang, setDeckOverhang] = useState(1.5); // Default
    const [girderSpacing, setGirderSpacing] = useState(2.0); // Default
    const [numGirders, setNumGirders] = useState(0);

    // Derived
    const overallWidth = parseFloat(carriagewayWidth) + 5;

    // Math Helpers
    const calcGirders = (width, overhang, spacing) => {
        if (!spacing || parseFloat(spacing) === 0) return 0;
        const totalOverhang = parseFloat(overhang); // Assuming input is total overhang
        // Formula: (OW - Overhang) / Spacing
        const n = (width - totalOverhang) / parseFloat(spacing);
        return Math.floor(n) + 1; // Number of girders is usually integer spaces + 1? 
        // Wait, "Spaces = Girders - 1". Formula says: "(..)/Spacing = No. of Girders".
        // Usually (Width)/Spacing gives number of SPACES. Number of Girders = Spaces + 1.
        // BUT the user requirements explicitly said: "(Overall Width – Overhang) / Spacing = No. of Girders"
        // This formula implies Spacing is center-to-center and the division result IS the count.
        // Example: Width=12, Overhang=2 => 10 / 2 = 5 Girders.
        // Checks out dimensionally if Spacing is per girder block? 
        // Let's stick strictly to the user formula literal: N = (OW - Ovehang) / Spacing.
        return Math.round(n);
    };

    const calcSpacing = (width, overhang, n) => {
        if (!n || parseInt(n) === 0) return 0;
        // Spacing = (OW - Overhang) / N
        const s = (width - parseFloat(overhang)) / parseInt(n);
        return parseFloat(s.toFixed(1)); // 1 decimal
    };

    // Initial Calculation on Mount or Width Change
    useEffect(() => {
        // Default behavior: calculate N based on default Spacing
        const n = calcGirders(overallWidth, deckOverhang, girderSpacing);
        setNumGirders(n);
    }, [carriagewayWidth]);

    // Handlers
    const updateSpacing = (val) => {
        setGirderSpacing(val);
        // Auto-update Girders
        const n = calcGirders(overallWidth, deckOverhang, val);
        setNumGirders(n);
    };

    const updateNumGirders = (val) => {
        setNumGirders(val);
        // Auto-update Spacing
        const s = calcSpacing(overallWidth, deckOverhang, val);
        setGirderSpacing(s);
    };

    // Changing Overhang updates Girders (keeping Spacing constant)
    const updateOverhang = (val) => {
        setDeckOverhang(val);
        // Recalc Girders
        const n = calcGirders(overallWidth, val, girderSpacing);
        setNumGirders(n);
    };

    return {
        carriagewayWidth,
        setCarriagewayWidth,
        deckOverhang,
        setDeckOverhang: updateOverhang,
        girderSpacing,
        setGirderSpacing: updateSpacing,
        numGirders,
        setNumGirders: updateNumGirders
    };
};

export default useGeometryAutoUpdate;
