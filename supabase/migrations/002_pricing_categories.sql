-- Expand pricing_plans.billing_type check constraint for 4 catalogue sections
alter table public.pricing_plans
  drop constraint if exists pricing_plans_billing_type_check;

alter table public.pricing_plans
  add constraint pricing_plans_billing_type_check
  check (billing_type in ('monthly', 'website', 'creative', 'videography', 'hourly', 'bundle'));
