import React from 'react';
import { UI_CONSTANTS } from '../../../constants';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  variant = 'default',
  padding = 'md',
  onClick
}) => {
  const baseClasses = 'card';
  const variantClasses = `card--${variant}`;
  const paddingClasses = `card--padding-${padding}`;
  const clickableClasses = onClick ? 'card--clickable' : '';

  return (
    <>
      <div
        className={`${baseClasses} ${variantClasses} ${paddingClasses} ${clickableClasses} ${className}`}
        onClick={onClick}
      >
        {children}
      </div>

      <style>{`
        .card {
          background: rgba(255, 255, 255, 0.4);
          backdrop-filter: blur(30px);
          -webkit-backdrop-filter: blur(30px);
          border-radius: ${UI_CONSTANTS.BORDER_RADIUS.XXL};
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 
            ${UI_CONSTANTS.SHADOWS.XL},
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
          transition: all ${UI_CONSTANTS.ANIMATION.DURATION}ms ${UI_CONSTANTS.ANIMATION.EASING};
          position: relative;
          overflow: hidden;
        }

        .card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
        }

        .card--default {
          background: rgba(255, 255, 255, 0.4);
          border-color: rgba(255, 255, 255, 0.3);
        }

        .card--elevated {
          background: rgba(255, 255, 255, 0.5);
          border-color: rgba(255, 255, 255, 0.4);
          box-shadow: 
            ${UI_CONSTANTS.SHADOWS.XXL},
            inset 0 1px 0 rgba(255, 255, 255, 0.6);
        }

        .card--outlined {
          background: transparent;
          border-color: rgba(255, 255, 255, 0.2);
          box-shadow: none;
        }

        .card--padding-sm {
          padding: ${UI_CONSTANTS.SPACING.MD};
        }

        .card--padding-md {
          padding: ${UI_CONSTANTS.SPACING.XL};
        }

        .card--padding-lg {
          padding: ${UI_CONSTANTS.SPACING.XXL};
        }

        .card--clickable {
          cursor: pointer;
        }

        .card--clickable:hover {
          transform: translateY(-2px);
        }

        .card--clickable:hover.card--default {
          box-shadow: 
            ${UI_CONSTANTS.SHADOWS.XXL},
            inset 0 1px 0 rgba(255, 255, 255, 0.6);
        }

        .card--clickable:hover.card--elevated {
          box-shadow: 
            0 25px 50px rgba(0, 0, 0, 0.2),
            0 12px 24px rgba(0, 0, 0, 0.15),
            inset 0 1px 0 rgba(255, 255, 255, 0.7);
        }

        .card--clickable:hover.card--outlined {
          border-color: rgba(255, 255, 255, 0.3);
          background: rgba(255, 255, 255, 0.1);
        }

        .card--clickable:active {
          transform: translateY(0);
          transition: transform 0.1s ease;
        }

        .theme-dark .card--default {
          background: rgba(0, 0, 0, 0.3);
          border-color: rgba(255, 255, 255, 0.1);
          box-shadow: 
            ${UI_CONSTANTS.SHADOWS.XL},
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
        }

        .theme-dark .card--elevated {
          background: rgba(0, 0, 0, 0.4);
          border-color: rgba(255, 255, 255, 0.15);
          box-shadow: 
            ${UI_CONSTANTS.SHADOWS.XXL},
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
        }

        .theme-dark .card--outlined {
          background: transparent;
          border-color: rgba(255, 255, 255, 0.1);
        }

        .theme-dark .card--clickable:hover.card--default {
          box-shadow: 
            ${UI_CONSTANTS.SHADOWS.XXL},
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
        }

        .theme-dark .card--clickable:hover.card--elevated {
          box-shadow: 
            0 25px 50px rgba(0, 0, 0, 0.4),
            0 12px 24px rgba(0, 0, 0, 0.3),
            inset 0 1px 0 rgba(255, 255, 255, 0.3);
        }

        .theme-dark .card--clickable:hover.card--outlined {
          border-color: rgba(255, 255, 255, 0.2);
          background: rgba(0, 0, 0, 0.2);
        }

        @media (max-width: 768px) {
          .card--padding-md {
            padding: ${UI_CONSTANTS.SPACING.LG};
          }

          .card--padding-lg {
            padding: ${UI_CONSTANTS.SPACING.XL};
          }
        }
      `}</style>
    </>
  );
};

export default Card;
