import React, { useEffect, useState } from 'react';
import { getUsers } from '../service/usuarioService';
import { UserCard } from '../components/UserCard';
import './UsersPage.css';

export const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUsers()
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) return <div className="loading">Cargando usuarios...</div>;

  return (
    <div className="users-page-container">
      <h2>Users Available</h2>
      <div className="users-grid">
        {users.map(user => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};