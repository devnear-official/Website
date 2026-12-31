import Navbar from '@/components/layout/navbar/Navbar';
import Footer from '@/components/layout/Footer';
import MotionController from '@/components/motion/MotionController';
import WhatsAppButton from '@/components/layout/WhatsAppButton';

// Public website chrome: navbar on top, footer + floating WhatsApp button at the bottom.
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MotionController />
      <Navbar />
      {children}
      <Footer />
      <WhatsAppButton />
    </>
  );
}
