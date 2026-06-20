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

export type Book = {
  id: number;
  book_id: number;
  goodreads_book_id: number;
  isbn: string;
  title: string;
  authors: string;
  publication_year: number;
  average_rating: number;
  ratings_count: number;
  tag: string;
  description: string[];
  image: string;
};

export const books: Book[] = [
  {
    id: 1,
    book_id: 1,
    goodreads_book_id: 2767052,
    isbn: '9780439708180',
    title: 'Гарри Поттер и философский камень',
    authors: 'Дж. К. Роулинг',
    publication_year: 1997,
    average_rating: 4.47,
    ratings_count: 4780653,
    tag: 'fantasy',
    image: Book1,
    description: [
      'Первый роман цикла о Гарри Поттере. Книга относится к жанру фэнтези и описывает знакомство героя с миром магии, школой Хогвартс и первыми испытаниями.',
      'В каталоге книга связана с автором через таблицу Book_Author, с тегами через Book_Tag, а пользовательские оценки хранятся отдельно в таблице Rating.'
    ]
  },
  {
    id: 2,
    book_id: 2,
    goodreads_book_id: 3,
    isbn: '9780618640157',
    title: 'Властелин колец',
    authors: 'Дж. Р. Р. Толкин',
    publication_year: 1954,
    average_rating: 4.52,
    ratings_count: 681555,
    tag: 'fantasy',
    image: Book2,
    description: [
      'Эпический роман о походе Братства кольца и противостоянии Саурону. Произведение является одним из ключевых текстов современной фэнтези-литературы.',
      'Для предметной области книга является основной сущностью, а автор, тег и рейтинг являются связанными объектами каталога.'
    ]
  },
  {
    id: 3,
    book_id: 3,
    goodreads_book_id: 5470,
    isbn: '9780451524935',
    title: '1984',
    authors: 'Джордж Оруэлл',
    publication_year: 1949,
    average_rating: 4.19,
    ratings_count: 1956832,
    tag: 'dystopia',
    image: Book3,
    description: [
      'Антиутопический роман о тоталитарном обществе, контроле информации и подавлении личности. Книга часто используется как пример политической антиутопии.',
      'В таблице книг для такого объекта важны название, год публикации, ISBN и средний рейтинг.'
    ]
  },
  {
    id: 4,
    book_id: 4,
    goodreads_book_id: 1885,
    isbn: '9780141439518',
    title: 'Гордость и предубеждение',
    authors: 'Джейн Остин',
    publication_year: 1813,
    average_rating: 4.28,
    ratings_count: 2035490,
    tag: 'classic',
    image: Book4,
    description: [
      'Классический роман о семье Беннет, социальных условностях, браке и личном выборе. Произведение относится к классике английской литературы.',
      'В каталоге книга может участвовать в пользовательских рейтингах и фильтрации по жанровым тегам.'
    ]
  },
  {
    id: 5,
    book_id: 5,
    goodreads_book_id: 2657,
    isbn: '9780061120084',
    title: 'Убить пересмешника',
    authors: 'Харпер Ли',
    publication_year: 1960,
    average_rating: 4.27,
    ratings_count: 3255518,
    tag: 'classic',
    image: Book5,
    description: [
      'Роман о взрослении, справедливости и расовых предрассудках в американском Юге. История рассказана через восприятие ребенка.',
      'На странице книги показаны поля, соответствующие структуре таблицы Book и связанным справочникам.'
    ]
  },
  {
    id: 6,
    book_id: 6,
    goodreads_book_id: 4671,
    isbn: '9780743273565',
    title: 'Великий Гэтсби',
    authors: 'Фрэнсис Скотт Фицджеральд',
    publication_year: 1925,
    average_rating: 3.93,
    ratings_count: 2758812,
    tag: 'classic',
    image: Book6,
    description: [
      'Роман о мечте, социальном статусе и иллюзиях эпохи джаза. Центральная фигура произведения — загадочный Джей Гэтсби.',
      'Книга используется в приложении как пример объекта с автором, рейтингом и тегом классической литературы.'
    ]
  },
  {
    id: 7,
    book_id: 7,
    goodreads_book_id: 5907,
    isbn: '9780547928227',
    title: 'Хоббит',
    authors: 'Дж. Р. Р. Толкин',
    publication_year: 1937,
    average_rating: 4.28,
    ratings_count: 2099680,
    tag: 'fantasy',
    image: Book7,
    description: [
      'Приключенческая фэнтези-повесть о Бильбо Бэггинсе, гномах и путешествии к Одинокой горе.',
      'В списке книг это пример того, как один автор может быть связан с несколькими книгами через таблицу Book_Author.'
    ]
  },
  {
    id: 8,
    book_id: 8,
    goodreads_book_id: 11127,
    isbn: '9780064471046',
    title: 'Лев, колдунья и платяной шкаф',
    authors: 'К. С. Льюис',
    publication_year: 1950,
    average_rating: 4.23,
    ratings_count: 1531800,
    tag: 'fantasy',
    image: Book8,
    description: [
      'Первая опубликованная книга цикла о Нарнии. Дети попадают в волшебную страну и участвуют в борьбе против Белой колдуньи.',
      'Данные книги участвуют в группировке по году, автору и тегу на странице диаграмм.'
    ]
  },
  {
    id: 9,
    book_id: 9,
    goodreads_book_id: 234225,
    isbn: '9780441172719',
    title: 'Дюна',
    authors: 'Фрэнк Герберт',
    publication_year: 1965,
    average_rating: 4.25,
    ratings_count: 902400,
    tag: 'science-fiction',
    image: Book9,
    description: [
      'Научно-фантастический роман о планете Арракис, политике великих домов и борьбе за контроль над меланжем.',
      'В каталоге книга относится к тегу science-fiction и отображается в таблице с возможностью сортировки по рейтингу.'
    ]
  },
  {
    id: 10,
    book_id: 10,
    goodreads_book_id: 865,
    isbn: '9780061122415',
    title: 'Алхимик',
    authors: 'Пауло Коэльо',
    publication_year: 1988,
    average_rating: 3.90,
    ratings_count: 1299566,
    tag: 'fiction',
    image: Book10,
    description: [
      'Философская притча о поиске своего пути и личной легенды. Главный герой отправляется в путешествие за сокровищем.',
      'Книга показывает, что каталог может хранить не только технические поля, но и описательную информацию для карточки объекта.'
    ]
  },
  {
    id: 11,
    book_id: 11,
    goodreads_book_id: 10210,
    isbn: '9780141441146',
    title: 'Джейн Эйр',
    authors: 'Шарлотта Бронте',
    publication_year: 1847,
    average_rating: 4.14,
    ratings_count: 1409369,
    tag: 'classic',
    image: Book11,
    description: [
      'Роман воспитания о судьбе Джейн Эйр, ее независимости и нравственном выборе.',
      'На странице таблицы такую книгу можно отфильтровать по тегу classic или отсортировать по году публикации.'
    ]
  },
  {
    id: 12,
    book_id: 12,
    goodreads_book_id: 23692271,
    isbn: '9780062316097',
    title: 'Sapiens. Краткая история человечества',
    authors: 'Юваль Ной Харари',
    publication_year: 2011,
    average_rating: 4.36,
    ratings_count: 735000,
    tag: 'non-fiction',
    image: Book12,
    description: [
      'Научно-популярная книга об истории Homo sapiens, когнитивной революции, развитии обществ и современных изменениях.',
      'В приложении книга используется как пример объекта с тегом non-fiction и современным годом публикации.'
    ]
  }
];

export default books;
