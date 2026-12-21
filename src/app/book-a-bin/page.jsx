import React from 'react';
import Header from '../../components/Header';
import CallToBook from '../../components/CallToBook';
import InteractiveBins from '../../components/InteractiveBins';
import Footer from '../../components/footer';

export default function BookABinPage() {
  return (
    <main>
      <Header showHero={false} />
      <CallToBook />
      <InteractiveBins />
      <Footer />
    </main>
  );
}
