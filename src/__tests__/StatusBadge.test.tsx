import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import StatusBadge from '../components/StatusBadge/StatusBadge';
import type { UserStatus } from '../types/user';

describe('StatusBadge Component', () => {
  const statuses: UserStatus[] = ['active', 'inactive', 'pending', 'blacklisted'];

  statuses.forEach(status => {
    it(`renders ${status} status correctly`, () => {
      render(<StatusBadge status={status} />);
      const badge = screen.getByLabelText(`Status: ${status}`);
      expect(badge).toBeInTheDocument();
      expect(badge).toHaveTextContent(status.charAt(0).toUpperCase() + status.slice(1));
    });
  });

  it('has correct accessible label for active status', () => {
    render(<StatusBadge status="active" />);
    expect(screen.getByLabelText('Status: active')).toBeInTheDocument();
  });

  it('has correct accessible label for blacklisted status', () => {
    render(<StatusBadge status="blacklisted" />);
    expect(screen.getByLabelText('Status: blacklisted')).toBeInTheDocument();
  });
});
