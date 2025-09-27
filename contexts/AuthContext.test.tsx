import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { AuthProvider } from './AuthContext';
import { useAuth } from '../hooks/useAuth';
import { User, UserRole } from '../types';

const mockUser: User = {
  id: '1',
  name: 'Test User',
  role: UserRole.CASHIER,
};

const TestConsumer: React.FC = () => {
  const { currentUser, login, logout } = useAuth();

  return (
    <div>
      {currentUser && <div data-testid="user-name">{currentUser.name}</div>}
      <button onClick={() => login(mockUser)}>Login</button>
      <button onClick={() => logout()}>Logout</button>
    </div>
  );
};

describe('AuthProvider', () => {
  it('should persist user state when the component is remounted', () => {
    const { unmount } = render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    );

    // Initial state: No user
    expect(screen.queryByTestId('user-name')).not.toBeInTheDocument();

    // Log in
    act(() => {
      fireEvent.click(screen.getByText('Login'));
    });
    expect(screen.getByTestId('user-name')).toHaveTextContent('Test User');

    // Unmount and remount the component to simulate a page refresh
    unmount();
    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    );

    // This assertion is expected to fail with the buggy code, but pass with the fix.
    expect(screen.getByTestId('user-name')).toBeInTheDocument();
  });
});