import type { Metadata } from 'next';
import AuthForm from '@/features/auth/AuthForm';

export const metadata: Metadata = { title: 'Create your account', robots: { index: false } };

export default function Page() {
  return (
    <AuthForm
      title={'Create your account'}
      submit={'Create account'}
      fields={[
        { name: 'name', label: 'Your name', type: 'text' },
        { name: 'email', label: 'Email', type: 'email' },
        { name: 'password', label: 'Password', type: 'password' },
      ]}
      footer={[{ text: 'Already have an account?', link: 'Log in', href: '/login' }]}
    />
  );
}
