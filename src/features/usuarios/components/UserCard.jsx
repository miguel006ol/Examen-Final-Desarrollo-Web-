import React from 'react';
import './UserCard.css';

export const UserCard = ({ user }) => {
  return (
    <div className="user-card">
      <div className="user-avatar-container">
        {user.avatar ? (
          <img src={user.avatar} alt={user.name} className="user-avatar" />
        ) : (
          <div className="user-avatar-placeholder">
            {user.name.charAt(0).toUpperCase()}
          </div>
        )}
      </div>
      <div className="user-info">
        <h4 className="user-name">{user.name}</h4>
        <p className="user-email">{user.email}</p>
      </div>
    </div>
  );
};