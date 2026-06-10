import { useEffect, useState } from 'react';
import { getBillingPlans } from '../../api/billingApi';
import { AppShell } from '../../components/common/AppShell';
import type { BillingPlansResponse } from '../../types/api.types';
import './BillingScreen.css';

export function BillingScreen() {
  const [billing, setBilling] = useState<BillingPlansResponse | null>(null);

  useEffect(() => {
    void getBillingPlans().then(setBilling).catch(() => setBilling(null));
  }, []);

  return (
    <AppShell>
      <main className="billing-screen">
        <h1>Billing & Subscription</h1>
        <p>Local mock billing is enabled. Stripe can replace this service later.</p>
        <div className="billing-screen__grid">
          {(billing?.plans ?? []).map((plan) => (
            <article
              className={
                plan.code === billing?.activePlan.code
                  ? 'billing-plan billing-plan--active'
                  : 'billing-plan'
              }
              key={plan.code}
            >
              <h2>{plan.name}</h2>
              <strong>{plan.priceLabel}</strong>
              <p>{plan.maxProjects} projects · {plan.maxOverlays} overlays</p>
              <p>
                Publish: {plan.canPublish ? 'Enabled' : 'Locked'} · Realtime:{' '}
                {plan.canUseRealtime ? 'Enabled' : 'Locked'}
              </p>
            </article>
          ))}
        </div>
      </main>
    </AppShell>
  );
}
