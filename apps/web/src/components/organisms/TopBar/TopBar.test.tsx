import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { TopBar } from './TopBar';

const { apiFetchMock } = vi.hoisted(() => ({ apiFetchMock: vi.fn() }));
const { pushMock } = vi.hoisted(() => ({ pushMock: vi.fn() }));

vi.mock('@/lib/api/client', () => ({ apiFetch: apiFetchMock }));
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: pushMock, refresh: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));

describe('TopBar account menu', () => {
  beforeEach(() => {
    apiFetchMock.mockResolvedValue({ data: [], meta: { unread: 0 } });
  });

  it('uses a stable trigger ID and labels the menu from that trigger', async () => {
    const user = userEvent.setup();
    render(
      <TopBar
        user={{ name: 'Ayesha Verifier', role: 'Verification Officer' }}
        userMenuItems={[{ label: 'Sign out', onSelect: vi.fn() }]}
      />,
    );

    const trigger = screen.getByRole('button', { name: 'Account menu for Ayesha Verifier' });
    expect(trigger).toHaveAttribute('id', 'account-menu-trigger');

    await user.click(trigger);
    const menu = await screen.findByRole('menu');
    expect(menu).toHaveAttribute('aria-labelledby', 'account-menu-trigger');
    expect(trigger).toHaveAttribute('aria-controls', menu.id);
  });

  it('pushes the employer jobs search when staff-enter is submitted', async () => {
    const user = userEvent.setup();
    render(
      <TopBar
        user={{ name: 'Ayesha Employer', role: 'Employer' }}
        searchHref="/employer/jobs"
        role="EMPLOYER"
        userMenuItems={[{ label: 'Sign out', onSelect: vi.fn() }]}
      />,
    );

    await user.type(screen.getByLabelText('Search'), 'hamza');
    await user.keyboard('{Enter}');

    expect(pushMock).toHaveBeenCalledWith('/employer/jobs?q=hamza');
  });

  it('labels verifier header search as company search', () => {
    render(
      <TopBar
        user={{ name: 'Ayesha Verifier', role: 'Verification Officer' }}
        searchHref="/verifier/companies"
        role="VERIFIER"
        userMenuItems={[{ label: 'Sign out', onSelect: vi.fn() }]}
      />,
    );

    expect(screen.getByPlaceholderText('Search companies…')).toBeInTheDocument();
  });
});
