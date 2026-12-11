'use client';

import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import Header from "./Header";
import Footer from "./Footer";
import FloatingContact from "./FloatingContact";
import PageLoader from "./PageLoader";
import { ScrollProgressBar } from "./MotionPrimitives";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminPage = pathname?.startsWith('/admintransfer');
  const isDriverDashboard = pathname?.startsWith('/driver/dashboard');
  const isPortalPage = isAdminPage || isDriverDashboard;

  return (
    <body className="flex flex-col min-h-screen" suppressHydrationWarning>
      <MotionConfig reducedMotion="user">
        {!isPortalPage && <PageLoader />}
        {!isPortalPage && <ScrollProgressBar />}
        {!isPortalPage && <Header />}
        <main className={isPortalPage ? 'w-full flex-grow' : 'flex-grow'}>{children}</main>
        {!isPortalPage && <Footer />}
        {!isPortalPage && <FloatingContact />}
      </MotionConfig>
    </body>
  );
}
