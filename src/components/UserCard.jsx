import React from 'react';
import Button from './Button';

export default function UserCard({ name, role, isActive, onToggleStatus }) {
    return (
        <div data-testid="user-card" className="user-card">
            <h3>{name}</h3>
            <p>Role: {role}</p>
            <span data-testid="status-badge">
                {isActive ? 'Active' : 'Inactive'}
            </span>
            {onToggleStatus && (
                <Button
                    label={isActive ? 'Deactivate' : 'Activate'}
                    onClick={onToggleStatus}
                    variant="secondary"
                />
            )}
        </div>
    );
}
