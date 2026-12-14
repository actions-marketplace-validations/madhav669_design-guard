import React from 'react';

export function ActionCard() {
  return (
    <div style={{ color: '#3b82f6', padding: '16px' }}>
      <img src="/preview.png" />
      <Button isDisabled variant="primary">Publish</Button>
      <button>Cancel</button>
    </div>
  );
}
