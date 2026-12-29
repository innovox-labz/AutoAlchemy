import {BrowserRouter, Route, Routes} from 'react-router-dom';
import {SiteLayout} from './components/SiteLayout';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {GalleryPage} from './pages/GalleryPage';
import {HomePage} from './pages/HomePage';
import {NotFoundPage} from './pages/NotFoundPage';
import {PrivacyPage} from './pages/PrivacyPage';
import {ServiceDetailPage} from './pages/ServiceDetailPage';
import {ServicesPage} from './pages/ServicesPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/ppf" element={<ServiceDetailPage serviceId="ppf" />} />
          <Route
            path="services/ceramic-coating"
            element={<ServiceDetailPage serviceId="ceramic" />}
          />
          <Route
            path="services/graphene-coating"
            element={<ServiceDetailPage serviceId="graphene" />}
          />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
