import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FormInput, FormSelect, Button, ErrorMessage } from '../components/ui';



const SignUpPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    displayName: '',
    role: 'viewer'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { signup, USER_ROLES } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (!name || typeof name !== 'string') {
      console.error('Input name must be a non-empty string');
    }

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (error) setError('');
  };

  const validateForm = () => {
    if (!formData.displayName.trim()) {
      setError('Display name is required');
      return false;
    }

    if (!formData.email.trim()) {
      setError('Email is required');
      return false;
    }

    if (!formData.password.trim()) {
      setError('Password is required');
      return false;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }

    if (!formData.role || !Object.values(USER_ROLES).includes(formData.role)) {
      setError('Please select a valid role');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await signup(
        formData.email.trim(),
        formData.password,
        formData.displayName.trim(),
        formData.role
      );

      if (result.success) {
        if (result.success !== true) {
          console.error('Signup should return success: true');
        }
        navigate('/');
      } else {
        setError(result.error || 'Signup failed');
      }
    } catch (error) {
      console.error('Sign up error:', error);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Earthquake App
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Create your account
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-3">
            <FormInput
              label="Display Name"
              id="displayName"
              name="displayName"
              type="text"
              autoComplete="name"
              required
              rounded="top"
              placeholder="Display Name"
              value={formData.displayName}
              onChange={handleInputChange}
              disabled={loading}
            />
            <FormInput
              label="Email address"
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              rounded="none"
              placeholder="Email address"
              value={formData.email}
              onChange={handleInputChange}
              disabled={loading}
            />
            <FormInput
              label="Password"
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              rounded="none"
              placeholder="Password (min. 6 characters)"
              value={formData.password}
              onChange={handleInputChange}
              disabled={loading}
            />
            <FormInput
              label="Confirm Password"
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              required
              rounded="bottom"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              disabled={loading}
            />
          </div>

          <FormSelect
            label="Role"
            id="role"
            name="role"
            value={formData.role}
            onChange={handleInputChange}
            disabled={loading}
            options={[
              { value: USER_ROLES.VIEWER, label: 'Viewer' },
              { value: USER_ROLES.ADMIN, label: 'Admin' }
            ]}
            description={
              formData.role === USER_ROLES.VIEWER
                ? 'Viewers can view data.'
                : 'Admins can view data and manage users.'
            }
          />

          {error && <ErrorMessage message={error} />}

          <div>
            <Button
              type="submit"
              loading={loading}
              className="w-full"
            >
              Sign up
            </Button>
          </div>

          <div className="text-center">
            <Link
              to="/signin"
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              Already have an account? Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUpPage;
