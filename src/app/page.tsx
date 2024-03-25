import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import LinkButton from './components/navigation/LinkButton';
import Image from 'next/image';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <Header />
      <section>
        <h1>female pressure</h1>
        <h2>database of people operating in electronic music</h2>
        <LinkButton to="/search">member search</LinkButton>
        <LinkButton to="/explore">intercative map</LinkButton>
      </section>
      <Footer />
    </main>
  );
}
