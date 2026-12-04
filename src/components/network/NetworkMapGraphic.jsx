import React from 'react';
import { RealtimeWorldNetworkMap } from './RealtimeWorldNetworkMap';
import { MapSkeleton } from '../common/Skeleton';

export const NetworkMapGraphic = ({ loading = false, onNavigate, onQuoteClick }) => {
  if (loading) {
    return <MapSkeleton />;
  }

  return (
    <div style={{ width: '100%', margin: '20px 0 28px 0' }}>
      <RealtimeWorldNetworkMap onNavigate={onNavigate} onQuoteClick={onQuoteClick} />
    </div>
  );
};
