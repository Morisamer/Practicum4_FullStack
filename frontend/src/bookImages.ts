import Book1 from './images/book1.jpg';
import Book2 from './images/book2.jpg';
import Book3 from './images/book3.jpg';
import Book4 from './images/book4.jpg';
import Book5 from './images/book5.jpg';
import Book6 from './images/book6.jpg';
import Book7 from './images/book7.jpg';
import Book8 from './images/book8.jpg';
import Book9 from './images/book9.jpg';
import Book10 from './images/book10.jpg';
import Book11 from './images/book11.jpg';
import Book12 from './images/book12.jpg';

const images: Record<string, string> = {
  book1: Book1,
  book2: Book2,
  book3: Book3,
  book4: Book4,
  book5: Book5,
  book6: Book6,
  book7: Book7,
  book8: Book8,
  book9: Book9,
  book10: Book10,
  book11: Book11,
  book12: Book12,
};

export function getBookImage(imageCode?: string) {
  return images[imageCode || ''] || Book1;
}
