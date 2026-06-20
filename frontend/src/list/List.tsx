import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BooksGrid from './components/BooksGrid';

function List() {
  return (
    <div>
      <Navbar active="2" />
      <BooksGrid />
      <Footer />
    </div>
  );
}

export default List;
