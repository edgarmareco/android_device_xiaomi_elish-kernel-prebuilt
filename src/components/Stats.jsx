import React from 'react';

const Stats = ({ totalItems, filteredCount }) => {
  return (
    <div className="stats">
      <div className="container">
        <div className="stats-content">
          <div className="stat-item">
            <span className="stat-icon">📊</span>
            <span className="stat-text">
              Mostrando <strong>{filteredCount}</strong> de <strong>{totalItems}</strong> items
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
