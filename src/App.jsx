import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import TopHeader from './components/TopHeader.jsx';
import ScrollToTop from './components/ScrollToTop'
import Header from './components/Header';
import Footer from './components/Footer.jsx';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import PdfLibrary from './pages/PdfLibrary';
import Apps from './pages/Apps.jsx';
import AppDetails from './pages/AppDetails.jsx';
import Contact from './pages/Contact.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsAndConditions from './pages/TermsAndConditions'

function App() {
  return (
    <BrowserRouter>
    <ScrollToTop />
      <div className="app">
        <TopHeader />
        <Header />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:slug" element={<ProductDetail />} />
            <Route path="/pdfs" element={<PdfLibrary />} />
            <Route path="/apps" element={<Apps />} />
            <Route path="/apps/:slug" element={<AppDetails />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsAndConditions />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;