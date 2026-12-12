import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from '../components/LoginForm';

describe('LoginForm Component', () => {
    test('renders email input, password input, and submit button', () => {
        render(<LoginForm />);
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
    });

    test('shows validation alert when submitted with empty fields', async () => {
        const user = userEvent.setup();
        render(<LoginForm />);

        await user.click(screen.getByRole('button', { name: /sign in/i }));
        expect(screen.getByRole('alert')).toHaveTextContent('Email and password are required.');
    });

    test('shows validation alert for invalid email format', async () => {
        const user = userEvent.setup();
        render(<LoginForm />);

        await user.type(screen.getByLabelText(/email/i), 'invalid-email');
        await user.type(screen.getByLabelText(/password/i), 'Secret123');
        await user.click(screen.getByRole('button', { name: /sign in/i }));

        expect(screen.getByRole('alert')).toHaveTextContent('Please enter a valid email address.');
    });

    test('submits valid credentials and triggers onSubmit callback', async () => {
        const user = userEvent.setup();
        const mockSubmit = jest.fn();
        render(<LoginForm onSubmit={mockSubmit} />);

        await user.type(screen.getByLabelText(/email/i), 'sangram@example.com');
        await user.type(screen.getByLabelText(/password/i), 'Pass@1234');
        await user.click(screen.getByRole('button', { name: /sign in/i }));

        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
        expect(screen.getByRole('status')).toHaveTextContent('Welcome back, sangram@example.com!');
        expect(mockSubmit).toHaveBeenCalledWith({
            email: 'sangram@example.com',
            password: 'Pass@1234'
        });
    });
});
