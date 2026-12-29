import {Outlet} from 'react-router-dom';
import {Footer} from './Footer';
import {Navigation} from './Navigation';
import {ScrollToTop} from './ScrollToTop';

export function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#111214] text-[#F4F1EA]">
      <ScrollToTop />
      <Navigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
