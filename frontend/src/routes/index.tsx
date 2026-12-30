import { Route, Routes } from 'react-router-dom';

import MainLayout from '../layouts/MainLayout';
import About from '../pages/About';
import Contact from '../pages/Contact';
import Home from '../pages/Home';
import Moderation from '../pages/Moderation';
import News from '../pages/News';
import NotFound from '../pages/NotFound';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path='/' element={<Home />} />
        <Route path='/noticias' element={<News />} />
        <Route path='/quemsomos' element={<About />} />
        <Route path='/faleconosco' element={<Contact />} />
        <Route path='/moderacao' element={<Moderation />} />
        <Route path='*' element={<NotFound />} />
      </Route>
    </Routes>
  );
}
