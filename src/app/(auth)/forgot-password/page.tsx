import type { Metadata } from 'next';
import AuthForm from '@/features/auth/AuthForm';

export const metadata: Metadata = { title: 'Reset your password', robots: { index: false } };

export default function Page() {
  return (
    <AuthForm
      title={'Reset your password'}
      submit={'Send reset link'}
      fields={[{ name: 'email', label: 'Email', type: 'email' }]}
      footer={[{ text: 'Remembered it?', link: 'Log in', href: '/login' }]}
    />
  );
}
