import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Provider } from 'react-redux';
import './styles.css';
import Main from './main/Main';
import List from './list/List';
import BookPage from './book/BookPage';
import Chart from './chart/Chart';
import Testing from './testing/Testing';
import CrudPage from './crud/CrudPage';
import store from './store';

const router = createBrowserRouter([
  { path: '/', element: <Main /> },
  { path: '/list', element: <List /> },
  { path: '/books/:id', element: <BookPage /> },
  { path: '/chart', element: <Chart /> },
  { path: '/testing', element: <Testing /> },
  { path: '/crud', element: <CrudPage /> },
  { path: '*', element: <Main /> },
]);

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>,
);
