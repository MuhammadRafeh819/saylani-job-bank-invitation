import { describe, expect, it } from 'vitest';
import { navigationFor } from './navigation';

describe('navigationFor', () => {
  it('exposes a persistent Referrals entry for staff', () => {
    const staff = navigationFor('STAFF');
    const items = staff.flatMap((section) => section.items);
    expect(
      items.find((item) => item.label === 'Referrals' && item.href === '/staff/referrals'),
    ).toBeDefined();
  });

  it('does not expose Referrals for employers (the workflow was retired)', () => {
    const employer = navigationFor('EMPLOYER');
    const items = employer.flatMap((section) => section.items);
    expect(items.find((item) => item.label === 'Referrals')).toBeUndefined();
  });

  it('does not expose Referrals for roles that cannot review them', () => {
    for (const role of ['BRANCH_ADMIN', 'VERIFIER', 'SUPER_ADMIN', 'APPLICANT'] as const) {
      const items = navigationFor(role).flatMap((section) => section.items);
      expect(items.find((item) => item.label === 'Referrals')).toBeUndefined();
    }
  });

  it('does not expose Calls to Verifier because no Verifier calls route exists', () => {
    const verifier = navigationFor('VERIFIER');
    const items = verifier.flatMap((section) => section.items);
    expect(items.find((item) => item.label === 'Calls')).toBeUndefined();
  });

  it('exposes Calls to Branch Admin', () => {
    const branchAdmin = navigationFor('BRANCH_ADMIN');
    const items = branchAdmin.flatMap((section) => section.items);
    expect(
      items.find((item) => item.label === 'Calls' && item.href === '/branch-admin/calls'),
    ).toBeDefined();
  });
});
