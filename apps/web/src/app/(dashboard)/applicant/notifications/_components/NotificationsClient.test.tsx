import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NotificationsClient } from './NotificationsClient';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ refresh: vi.fn() }),
}));

describe('NotificationsClient empty state', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'EventSource',
      class {
        addEventListener() {}
        close() {}
        set onerror(_value: unknown) {}
      },
    );
  });

  it('uses staff-appropriate copy instead of applicant/job-seeker language', () => {
    render(
      <NotificationsClient
        items={[]}
        unread={0}
        offers={[]}
        refusalReasons={[]}
        role="STAFF"
        emptyDescription="Updates about applicant registrations, referrals, applications, companies and branch activity will show here."
      />,
    );

    expect(screen.getByText('No updates yet')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Updates about applicant registrations, referrals, applications, companies and branch activity will show here.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/employer shortlists, hires or responds to you/i),
    ).not.toBeInTheDocument();
  });
});
