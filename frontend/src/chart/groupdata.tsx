import books from '../data';

export type TGroupRow = {
  id: number;
  Группа: string | number;
  'Минимальный рейтинг': number;
  'Максимальный рейтинг': number;
  'Средний рейтинг': number;
  'Количество книг': number;
};

export type TGroup = TGroupRow[];

type Key = 'authors' | 'publication_year' | 'tag';

const round = (value: number) => Math.round(value * 100) / 100;

function groupBy(key: Key): TGroup {
  const map = new Map<string | number, number[]>();
  books.forEach((book) => {
    const groupKey = book[key];
    const values = map.get(groupKey) || [];
    values.push(book.average_rating);
    map.set(groupKey, values);
  });

  return Array.from(map.entries()).map(([group, values], index) => ({
    id: index + 1,
    Группа: group,
    'Минимальный рейтинг': round(Math.min(...values)),
    'Максимальный рейтинг': round(Math.max(...values)),
    'Средний рейтинг': round(values.reduce((sum, item) => sum + item, 0) / values.length),
    'Количество книг': values.length,
  }));
}

export const authors = groupBy('authors');
export const years = groupBy('publication_year').sort((a, b) => Number(a.Группа) - Number(b.Группа));
export const tags = groupBy('tag');
