import React from 'react';
import Hero from '../components/Hero';
import Intro from '../components/Intro';
import Services from '../components/Services';
import Keel from '../components/Keel';
import Approach from '../components/Approach';
import Cta from '../components/Cta';
import Footer from '../components/Footer';

const Home = () => (
  <>
    <main id="main">
      <Hero />
      <Intro />
      <Services />
      <Keel />
      <Approach />
      <Cta />
    </main>
    <Footer />
  </>
);

export default Home;
