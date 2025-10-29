import React from 'react';
import { Card } from '../../ui';

const EmptyState: React.FC = () => {
  return (
    <Card className="empty-state">
      <div className="empty-content">
        <div className="empty-icon">🎵</div>
        <h3>No recordings</h3>
        <p>Start recording audio to see them here</p>
      </div>
    </Card>
  );
};

export default EmptyState;
