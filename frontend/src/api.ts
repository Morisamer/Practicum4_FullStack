import { Book, GroupRow, QuizItem } from './types';

const API_PREFIX = '/api';

async function requestJson<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_PREFIX}${url}`, {
    headers: { 'Content-Type': 'application/json', ...(options?.headers || {}) },
    ...options,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Ошибка запроса: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export function fetchBooks(params?: { limit?: number }) {
  const query = new URLSearchParams();
  if (params?.limit) {
    query.set('limit', String(params.limit));
  }
  const suffix = query.toString() ? `?${query.toString()}` : '';
  return requestJson<Book[]>(`/books${suffix}`);
}

export function fetchBook(id: string | number) {
  return requestJson<Book>(`/books/${id}`);
}

export function createBook(data: Partial<Book>) {
  return requestJson<Book>('/books', { method: 'POST', body: JSON.stringify(data) });
}

export function updateBook(id: number, data: Partial<Book>) {
  return requestJson<Book>(`/books/${id}`, { method: 'PUT', body: JSON.stringify(data) });
}

export function deleteBook(id: number) {
  return requestJson<{ deleted: boolean }>(`/books/${id}`, { method: 'DELETE' });
}

export function fetchGroupedData(group: 'tag' | 'author' | 'year') {
  return requestJson<GroupRow[]>(`/grouped?by=${group}`);
}

export function fetchQuiz() {
  return requestJson<QuizItem[]>('/quiz');
}
