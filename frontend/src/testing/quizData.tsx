export type TTask = {
  question: string;
  answer: string;
};

export type TOption = {
  value: string;
  label: string;
};

export type TQuizItem = {
  id: number;
  type: 'M' | 'S' | 'O' | 'C';
  title: string;
  tasks?: TTask[];
  options?: TOption[];
  correct?: string[];
};

export type TQuizzes = TQuizItem[];

export const quiz: TQuizzes = [
  {
    id: 1,
    type: 'M',
    title: 'Сопоставьте книгу и автора.',
    tasks: [
      { question: '1984', answer: 'Джордж Оруэлл' },
      { question: 'Дюна', answer: 'Фрэнк Герберт' },
      { question: 'Хоббит', answer: 'Дж. Р. Р. Толкин' },
      { question: 'Гордость и предубеждение', answer: 'Джейн Остин' },
    ],
  },
  {
    id: 2,
    type: 'M',
    title: 'Сопоставьте книгу и жанровый тег.',
    tasks: [
      { question: 'Властелин колец', answer: 'fantasy' },
      { question: 'Sapiens', answer: 'non-fiction' },
      { question: 'Убить пересмешника', answer: 'classic' },
      { question: '1984', answer: 'dystopia' },
    ],
  },
  {
    id: 3,
    type: 'S',
    title: 'Расположите книги по году публикации от более ранней к более поздней.',
    tasks: [
      { question: 'Гордость и предубеждение', answer: '1' },
      { question: 'Джейн Эйр', answer: '2' },
      { question: 'Великий Гэтсби', answer: '3' },
      { question: '1984', answer: '4' },
      { question: 'Дюна', answer: '5' },
    ],
  },
  {
    id: 4,
    type: 'O',
    title: 'Какая таблица хранит пользовательские оценки книг?',
    options: [
      { value: 'book', label: 'Book' },
      { value: 'rating', label: 'Rating' },
      { value: 'tag', label: 'Tag' },
      { value: 'book_author', label: 'Book_Author' },
    ],
    correct: ['rating'],
  },
  {
    id: 5,
    type: 'O',
    title: 'Какая таблица связывает книги и авторов отношением многие-ко-многим?',
    options: [
      { value: 'book_tag', label: 'Book_Tag' },
      { value: 'rating', label: 'Rating' },
      { value: 'book_author', label: 'Book_Author' },
      { value: 'user', label: 'User' },
    ],
    correct: ['book_author'],
  },
  {
    id: 6,
    type: 'C',
    title: 'Выберите поля, которые относятся к таблице Book.',
    options: [
      { value: 'book_id', label: 'book_id' },
      { value: 'isbn', label: 'isbn' },
      { value: 'average_rating', label: 'average_rating' },
      { value: 'tag_name', label: 'tag_name' },
      { value: 'rating', label: 'rating пользователя' },
    ],
    correct: ['book_id', 'isbn', 'average_rating'],
  },
  {
    id: 7,
    type: 'C',
    title: 'Выберите справочные или связующие таблицы предметной области.',
    options: [
      { value: 'tag', label: 'Tag' },
      { value: 'author', label: 'Author' },
      { value: 'book_tag', label: 'Book_Tag' },
      { value: 'book_author', label: 'Book_Author' },
      { value: 'book', label: 'Book' },
    ],
    correct: ['tag', 'author', 'book_tag', 'book_author'],
  },
];
