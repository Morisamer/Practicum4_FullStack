import * as React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Content from './components/Content';
import { fetchBooks } from '../api';
import { Book } from '../types';

function Main() {
  const [books, setBooks] = React.useState<Book[]>([]);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    fetchBooks({ limit: 8 }).then(setBooks).catch((err) => setError(err.message));
  }, []);

  return (
    <div>
      <Navbar active="1" />
      <Hero />
      <Gallery books={books.slice(0, 8)} error={error} />
      <Content books={books.slice(0, 6)} />
      <Footer />
    </div>
  );
}

export default Main;
