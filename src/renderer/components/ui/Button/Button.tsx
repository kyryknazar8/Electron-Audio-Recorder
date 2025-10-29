import React from 'react';
import { UI_CONSTANTS } from '../../../constants';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  title?: string;
}

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  type = 'button',
  title
}) => {
  const baseClasses = 'button';
  const variantClasses = `button--${variant}`;
  const sizeClasses = `button--${size}`;
  const disabledClasses = disabled ? 'button--disabled' : '';

  return (
    <>
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={`${baseClasses} ${variantClasses} ${sizeClasses} ${disabledClasses} ${className}`}
        title={title}
      >
        {children}
      </button>

      <style>{`
        .button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: ${UI_CONSTANTS.BORDER_RADIUS.MD};
          font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', Helvetica, Arial, sans-serif;
          font-weight: 600;
          font-size: 0.9rem;
          letter-spacing: -0.01em;
          cursor: pointer;
          transition: all ${UI_CONSTANTS.ANIMATION.DURATION}ms ${UI_CONSTANTS.ANIMATION.EASING};
          position: relative;
          overflow: hidden;
          user-select: none;
          box-shadow: ${UI_CONSTANTS.SHADOWS.SM};
        }

        .button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transition: left 0.5s ease;
        }

        .button:hover::before {
          left: 100%;
        }

        .button:hover {
          transform: translateY(-2px);
          box-shadow: ${UI_CONSTANTS.SHADOWS.MD};
        }

        .button:active {
          transform: translateY(0);
          transition: transform 0.1s ease;
        }

        .button--primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .button--primary:hover {
          background: linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%);
        }

        .button--secondary {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: rgba(0, 0, 0, 0.8);
        }

        .button--secondary:hover {
          background: rgba(255, 255, 255, 0.25);
          border-color: rgba(255, 255, 255, 0.3);
        }

        .button--danger {
          background: linear-gradient(135deg, #ff3b30 0%, #d70015 100%);
          color: white;
        }

        .button--danger:hover {
          background: linear-gradient(135deg, #e6342a 0%, #c10013 100%);
        }

        .button--success {
          background: linear-gradient(135deg, #34c759 0%, #30d158 100%);
          color: white;
        }

        .button--success:hover {
          background: linear-gradient(135deg, #2fb350 0%, #2bc54e 100%);
        }

        .theme-dark .button--secondary {
          background: rgba(0, 0, 0, 0.3);
          border-color: rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.9);
        }

        .theme-dark .button--secondary:hover {
          background: rgba(0, 0, 0, 0.4);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .theme-dark .button--secondary::before {
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
        }

        @media (max-width: 768px) {
          .button {
            padding: 0.625rem 1.25rem;
            font-size: 0.85rem;
          }

          .button--sm {
            padding: 0.5rem 0.875rem;
            font-size: 0.75rem;
          }

          .button--lg {
            padding: 0.875rem 1.75rem;
            font-size: 0.95rem;
          }
        }
      `}</style>
    </>
  );
};

export default Button;
