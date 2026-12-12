import React, { useState } from 'react';
import Button from './Button';

export default function LoginForm({ onSubmit }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!email.trim() || !password.trim()) {
            setError('Email and password are required.');
            return;
        }

        if (!email.includes('@')) {
            setError('Please enter a valid email address.');
            return;
        }

        setSubmitted(true);
        if (onSubmit) {
            onSubmit({ email: email.trim(), password });
        }
    };

    return (
        <form onSubmit={handleSubmit} aria-label="Login Form" noValidate>

            <div>
                <label htmlFor="emailInput">Email</label>
                <input
                    id="emailInput"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <div>
                <label htmlFor="passwordInput">Password</label>
                <input
                    id="passwordInput"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            {error && (
                <p role="alert" style={{ color: 'red' }}>
                    {error}
                </p>
            )}

            {submitted && !error && (
                <p role="status">Welcome back, {email}!</p>
            )}

            <Button type="submit" label="Sign In" />
        </form>
    );
}
