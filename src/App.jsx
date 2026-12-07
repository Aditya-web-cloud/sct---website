import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import DonationModal from './components/DonationModal';

import Home from './pages/Home';
import About from './pages/About';
import Wings from './pages/Wings';
import Causes from './pages/Causes';
import Programs from './pages/Programs';
import Gallery from './pages/Gallery';
import Donate from './pages/Donate';
import Contact from './pages/Contact';

export default function App() {
  const [donateModalOpen, setDonateModalOpen] = useState(false);
  const [modalAmount, setModalAmount] = useState(1000);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 5500);
  };

  const handleOpenDonate = (amt = 1000) => {
    setModalAmount(amt);
    setDonateModalOpen(true);
  };

  const handleDonationComplete = ({ name, amount }) => {
    showToast(`🙏 Thank you, ${name}! Your gift of ₹${Number(amount).toLocaleString('en-IN')} has been received with deep gratitude. 80G tax receipt will be delivered.`);
  };

  return (
    <BrowserRouter>
      <div className="app-layout">
        {/* Scroll restoration & floating top trigger */}
        <ScrollToTop />

        {/* Global Navigation Header */}
        <Navbar onOpenDonate={handleOpenDonate} />

        {/* Dynamic Route Pages */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home onOpenDonate={handleOpenDonate} />} />
            <Route path="/about" element={<About />} />
            <Route path="/wings" element={<Wings />} />
            <Route path="/causes" element={<Causes />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/donate" element={<Donate onShowToast={showToast} />} />
            <Route path="/contact" element={<Contact onShowToast={showToast} />} />
            <Route path="*" element={<Home onOpenDonate={handleOpenDonate} />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer onShowToast={showToast} />

        {/* Global Donation Checkout Modal */}
        <DonationModal
          isOpen={donateModalOpen}
          onClose={() => setDonateModalOpen(false)}
          initialAmount={modalAmount}
          onDonationComplete={handleDonationComplete}
        />

        {/* Toast Alert Notice */}
        {toastMessage && (
          <div className="toast-notice show">
            <i className="fa-solid fa-circle-check" style={{ color: '#22c55e', fontSize: '1.25rem' }}></i>
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </BrowserRouter>
  );
}
