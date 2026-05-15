import { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import ContactDrawer from './ContactDrawer';
import SmoothScroll from '../SmoothScroll';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation } from 'react-router-dom';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();

  return (
    <SmoothScroll>
      <div className="relative min-h-screen">
        <Navbar />
        <main>
          {children}
        </main>
        <Footer />
        <ContactDrawer />
      </div>
    </SmoothScroll>
  );
}
