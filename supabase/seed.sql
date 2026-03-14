do $$
declare
  demo_user_id uuid := '00000000-0000-0000-0000-000000000001';
  checkout_project_id uuid := '10000000-0000-0000-0000-000000000001';
  onboarding_project_id uuid := '10000000-0000-0000-0000-000000000002';
  checkout_scan_id uuid := '20000000-0000-0000-0000-000000000001';
  signup_scan_id uuid := '20000000-0000-0000-0000-000000000002';
begin
  insert into auth.users (
    id,
    instance_id,
    aud,
    role,
    email,
    encrypted_password,
    email_confirmed_at,
    raw_app_meta_data,
    raw_user_meta_data,
    created_at,
    updated_at
  )
  values (
    demo_user_id,
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'demo@autotestgen.ai',
    crypt('DemoPass123!', gen_salt('bf')),
    now(),
    '{"provider":"email","providers":["email"]}',
    '{"full_name":"Demo QA Lead"}',
    now(),
    now()
  )
  on conflict (id) do nothing;

  insert into public.users (id, email, full_name, plan, monthly_scan_limit, scans_used, api_usage)
  values (demo_user_id, 'demo@autotestgen.ai', 'Demo QA Lead', 'Pro Trial', 100, 12, 18420)
  on conflict (id) do update
  set email = excluded.email,
      full_name = excluded.full_name,
      plan = excluded.plan,
      monthly_scan_limit = excluded.monthly_scan_limit,
      scans_used = excluded.scans_used,
      api_usage = excluded.api_usage;

  insert into public.projects (id, user_id, name, target_url)
  values
    (checkout_project_id, demo_user_id, 'Growth Checkout', 'https://app.example.com/checkout'),
    (onboarding_project_id, demo_user_id, 'Onboarding Flow', 'https://app.example.com/signup')
  on conflict (id) do nothing;

  insert into public.scans (id, user_id, project_id, url, framework, language, status, detected_elements)
  values
    (
      checkout_scan_id,
      demo_user_id,
      checkout_project_id,
      'https://app.example.com/checkout',
      'playwright',
      'javascript',
      'completed',
      '{"buttons":5,"inputs":3,"forms":1,"links":7,"dropdowns":1,"navigation":1,"highlights":["Primary checkout form","Payment CTA","Promo code toggle","Top navigation"]}'::jsonb
    ),
    (
      signup_scan_id,
      demo_user_id,
      onboarding_project_id,
      'https://app.example.com/signup',
      'selenium',
      'python',
      'completed',
      '{"buttons":4,"inputs":4,"forms":1,"links":5,"dropdowns":0,"navigation":1,"highlights":["Signup form","Password validation","Plan picker","Terms link"]}'::jsonb
    )
  on conflict (id) do nothing;

  insert into public.generated_tests (id, user_id, scan_id, url, framework, language, summary, generated_code, status)
  values
    (
      '30000000-0000-0000-0000-000000000001',
      demo_user_id,
      checkout_scan_id,
      'https://app.example.com/checkout',
      'playwright',
      'javascript',
      'Checkout flow with page load, payment CTA, promo validation, and navigation assertions.',
      'import { test, expect } from "@playwright/test";\n\ntest("page loads successfully", async ({ page }) => {\n  await page.goto("https://app.example.com/checkout");\n  await expect(page.locator("body")).toBeVisible();\n});',
      'ready'
    ),
    (
      '30000000-0000-0000-0000-000000000002',
      demo_user_id,
      signup_scan_id,
      'https://app.example.com/signup',
      'selenium',
      'python',
      'Signup coverage with page load, field validation, CTA interaction, and negative path assertions.',
      'from selenium import webdriver\nfrom selenium.webdriver.common.by import By\n\ndriver = webdriver.Chrome()\ndriver.get("https://app.example.com/signup")',
      'draft'
    )
  on conflict (id) do nothing;
end $$;
