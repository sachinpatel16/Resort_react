import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import Activities from './pages/Activities';
import Packages from './pages/Packages';
import Dining from './pages/Dining';
import Gallery from './pages/Gallery';
import Events from './pages/Events';
import Contact from './pages/Contact';
import Book from './pages/Book';
import NotFound from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'rooms', element: <Rooms /> },
      { path: 'activities', element: <Activities /> },
      { path: 'packages', element: <Packages /> },
      { path: 'dining', element: <Dining /> },
      { path: 'gallery', element: <Gallery /> },
      { path: 'events', element: <Events /> },
      { path: 'contact', element: <Contact /> },
      { path: 'book', element: <Book /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);