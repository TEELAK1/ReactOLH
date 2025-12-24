import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Reusable Button Component
 * 
 * @param {string} variant - 'primary', 'secondary', or 'outline'
 * @param {string} size - 'sm', 'md', 'lg'
 * @param {string} to - If provided, renders as a Link
 * @param {function} onClick - Function to run when clicked
 * @param {node} icon - Optional icon component to display
 */
const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    to,
    icon: Icon,
    className = '',
    ...props
}) => {
    // Base classes for all buttons
    const baseClass = "btn";

    // Dynamic classes based on props
    const variantClass = `btn-${variant}`;
    const sizeClass = `btn-${size}`;

    // Combine all classes
    const finalClass = `${baseClass} ${variantClass} ${sizeClass} ${className}`;

    // If 'to' prop is passed, we allow this button to act like a Link
    if (to) {
        return (
            <Link to={to} className={finalClass} {...props}>
                {Icon && <Icon size={18} />}
                {children}
            </Link>
        );
    }

    // Otherwise, it's a standard button
    return (
        <button className={finalClass} {...props}>
            {Icon && <Icon size={18} />}
            {children}
        </button>
    );
};

export default Button;
