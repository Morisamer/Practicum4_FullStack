export type Book = {
  id: number;
  book_id: number;
  goodreads_book_id: number;
  isbn: string;
  title: string;
  authors: string;
  publication_year: number;
  average_rating: number;
  user_rating_average: number | null;
  ratings_count: number;
  tag: string;
  image_code: string;
  description: string[];
};

export type GroupRow = {
  id: number;
  group: string;
  count: number;
  min_rating: number;
  max_rating: number;
  avg_rating: number;
};

export type Task = {
  question: string;
  answer: string;
};

export type Option = {
  value: string;
  label: string;
};

export type QuizItem = {
  id: number;
  type: 'M' | 'S' | 'O' | 'C';
  title: string;
  tasks: Task[];
  options: Option[];
  correct: string[];
};
