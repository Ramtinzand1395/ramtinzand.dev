import type { PropsWithChildren } from 'react';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export const MainLayout = ({ children }: PropsWithChildren) => (
  <>
    <AnimatedBackground />
    <Navbar />
    <main>{children}</main>
    <Footer />
  </>
);
