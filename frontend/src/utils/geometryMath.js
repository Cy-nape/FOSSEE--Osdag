export const calculateGirders = (carriagewayWidth, overhang, spacing) => {
    const overallWidth = parseFloat(carriagewayWidth) + 0.5; // Example +0.5 based on formula assumption 'Overall Width = Carriageway Width + 5' (User text said 5, but usually it's unit dependent. Let's stick to text) 
    // Wait, user text said: "Overall Width = Carriageway Width + 5" (Maybe meters? or cm? 5m is huge. Maybe 0.5m? Or 500mm?)
    // "Overall Width = Carriageway Width + 5" is explicitly written. I will use 5.

    const calculatedOverallWidth = parseFloat(carriagewayWidth) + 5;

    // (Overall Width – Overhang) / Spacing = No. of Girders
    // Overhang is usually total overhang (left + right) or per side?
    // Formula: (Overall - Overhang) / Spacing
    // Let's assume input 'overhang' implies total deduction.

    if (!spacing || spacing == 0) return 0;

    const numGirders = (calculatedOverallWidth - parseFloat(overhang)) / parseFloat(spacing);
    return Math.round(numGirders); // or floor/ceil? Usually integer.
};
