// Database access lives here (server only). Not connected yet.
// Suggested: PostgreSQL + Prisma or Drizzle. Keep all queries in this folder so pages
// and API routes never talk to the database directly.
import 'server-only';
import type { ContactMessage, Inquiry } from '@/types/inquiry';

export async function saveInquiry(data: Inquiry) {
  // TODO: insert into the inquiries table and notify the team (email / WhatsApp / CRM).
  console.info('[inquiry]', data.idea);
  return { id: `inq_${Date.now()}` };
}

export async function saveContact(data: ContactMessage) {
  // TODO: insert into the messages table and notify the team.
  console.info('[contact]', data.name);
  return { id: `msg_${Date.now()}` };
}
