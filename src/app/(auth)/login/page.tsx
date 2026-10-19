import type { Metadata } from 'next';
import AuthForm from '@/features/auth/AuthForm';

export const metadata: Metadata = { title: 'Log in to your portal', robots: { index: false } };

export default function Page() {
  return (
    <AuthForm
      title={'Log in to your portal'}
      submit={'Log in'}
      fields={[
        { name: 'email', label: 'Email', type: 'email' },
        { name: 'password', label: 'Password', type: 'password' },
      ]}
      footer={[
        { text: 'New client?', link: 'Create an account', href: '/register' },
        { text: 'Forgot your password?', link: 'Reset it', href: '/forgot-password' },
      ]}
    />
  );
}
