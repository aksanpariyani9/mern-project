import React, { useState, useEffect } from 'react';
import { Container, Table, Alert, Spinner } from 'react-bootstrap';
import axios from 'axios';

const UserManagementPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/users');
        setUsers(response.data);
      } catch (err) {
        console.error('Error fetching users:', err);
        setError('Failed to load user data. Please check the server connection.');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" variant="warning" />
        <p className="mt-2" style={{ color: '#ffc107', fontFamily: 'Nunito, sans-serif' }}>Loading users...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger" className="text-center">
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-5 vh-100">
      <h1 className="text-center mb-5" style={{ fontFamily: 'Playfair Display, serif', color: '#ffc107' }}>
        User Management
      </h1>
      {users.length === 0 ? (
        <Alert variant="info" className="text-center">
          No users found.
        </Alert>
      ) : (
        <Table striped bordered hover responsive variant="dark" className="shadow-sm">
          <thead>
            <tr>
              <th style={{ fontFamily: 'Nunito, sans-serif' }}>ID</th>
              <th style={{ fontFamily: 'Nunito, sans-serif' }}>Username</th>
              <th style={{ fontFamily: 'Nunito, sans-serif' }}>Email</th>
              <th style={{ fontFamily: 'Nunito, sans-serif' }}>Joined On</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td style={{ fontFamily: 'Nunito, sans-serif' }}>{user._id}</td>
                <td style={{ fontFamily: 'Nunito, sans-serif' }}>{user.username}</td>
                <td style={{ fontFamily: 'Nunito, sans-serif' }}>{user.email}</td>
                <td style={{ fontFamily: 'Nunito, sans-serif' }}>
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default UserManagementPage;