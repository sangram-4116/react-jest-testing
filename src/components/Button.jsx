import React from 'react';

export default function Button({
    label,
    onClick,
    variant = 'primary',
    disabled = false,
    type = 'button'
}) {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            data-testid="custom-button"
            className={`btn btn-${variant}`}
        >
            {label}
        </button>
    );
}
