import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

const Admin = lazy(() => import('./pages/Admin'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AppContent() {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');

  if (isAdminPage) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#f2f1eb]" />}>
        <Routes><Route path="/admin" element={<Admin />} /><Route path="*" element={<NotFound />} /></Routes>
      </Suspense>
    );
  }

  return (
    <div className={`bz-app-shell flex min-h-screen flex-col${location.pathname === '/' ? ' bz-is-home' : ''}`}>
      <ScrollToTop />
      <Header />
      <main className="flex-grow">
        <Suspense fallback={<div className="min-h-[65vh] bg-[#f2f1eb]" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  const basename = import.meta.env.BASE_URL || '/';
  return <BrowserRouter basename={basename}><AppContent /></BrowserRouter>;
}

export default App;
