import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Button from '../components/Button';

describe('Button Component', () => {
    test('renders with the provided label and default primary class', () => {
        render(<Button label="Click Me" />);
        const btn = screen.getByTestId('custom-button');
        expect(btn).toBeInTheDocument();
        expect(btn).toHaveTextContent('Click Me');
        expect(btn).toHaveClass('btn-primary');
    });

    test('applies custom variant class when passed', () => {
        render(<Button label="Delete" variant="danger" />);
        expect(screen.getByTestId('custom-button')).toHaveClass('btn-danger');
    });

    test('calls onClick handler when clicked', () => {
        const handleClick = jest.fn();
        render(<Button label="Submit" onClick={handleClick} />);
        fireEvent.click(screen.getByText('Submit'));
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    test('does not fire onClick when disabled', () => {
        const handleClick = jest.fn();
        render(<Button label="Disabled" onClick={handleClick} disabled={true} />);
        const btn = screen.getByTestId('custom-button');
        expect(btn).toBeDisabled();
        fireEvent.click(btn);
        expect(handleClick).not.toHaveBeenCalled();
    });
});
