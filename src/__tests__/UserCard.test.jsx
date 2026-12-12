import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import UserCard from '../components/UserCard';

describe('UserCard Component', () => {
    test('renders user name, role, and Active badge', () => {
        render(<UserCard name="Sangram Das" role="Full-Stack Intern" isActive={true} />);
        expect(screen.getByText('Sangram Das')).toBeInTheDocument();
        expect(screen.getByText('Role: Full-Stack Intern')).toBeInTheDocument();
        expect(screen.getByTestId('status-badge')).toHaveTextContent('Active');
    });

    test('renders Inactive badge and calls onToggleStatus when button clicked', () => {
        const handleToggle = jest.fn();
        render(
            <UserCard
                name="Test User"
                role="Developer"
                isActive={false}
                onToggleStatus={handleToggle}
            />
        );

        expect(screen.getByTestId('status-badge')).toHaveTextContent('Inactive');
        const toggleBtn = screen.getByText('Activate');
        fireEvent.click(toggleBtn);
        expect(handleToggle).toHaveBeenCalledTimes(1);
    });
});
