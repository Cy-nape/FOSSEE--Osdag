import React from 'react';
import '../../styles/forms.css';
import { Loader2 } from 'lucide-react';

const Button = ({
    children,
    onClick,
    disabled,
    loading = false,
    variant = 'primary', // primary, secondary, danger
    type = "button",
    fullWidth = false,
    ...props
}) => {
    // Base class
    let className = 'btn';

    // Variant classes (we can implement these in forms.css or inline styles for now)
    if (variant === 'secondary') className += ' btn-secondary';
    if (variant === 'danger') className += ' btn-danger';
    if (fullWidth) className += ' btn-full';

    return (
        <button
            type={type}
            className={className}
            onClick={onClick}
            disabled={disabled || loading}
            {...props}
            style={{
                position: 'relative',
                width: fullWidth ? '100%' : 'auto',
                ...props.style
            }}
        >
            {loading && (
                <Loader2
                    className="spin-anim"
                    size={18}
                    style={{ marginRight: '8px', animation: 'spin 1s linear infinite' }}
                />
            )}
            {!loading && children}
        </button>
    );
};

export default Button;
