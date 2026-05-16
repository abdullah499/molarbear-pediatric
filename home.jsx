/* global React, ReactDOM, SiteHeader, SiteFooter, BookingModal, Hero, TrustStrip, Services, WhyUs, Team, InsuranceChecker, FirstVisit, Reviews, Locations, FAQ, BlogPreview */
const { useState } = React;

function HomePage() {
  const openBook = () => { window.location.href = "Contact.html"; };

  return (
    <>
      <SiteHeader onBookClick={openBook} currentPage="home" />
      <main>
        <Hero onBookClick={openBook} />
        <TrustStrip />
        <Services onBookClick={openBook} />
        <WhyUs />
        <Team />
        <FirstVisit />
        <InsuranceChecker />
        <Reviews />
        <Locations />
        <FAQ />
        <BlogPreview />
      </main>
      <SiteFooter onBookClick={openBook} />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<HomePage />);
