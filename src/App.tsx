import AdminAdvisors from './admin/Advisors'
import AdminFaqs from './admin/Faqs'
import AdminLayout from './admin/AdminLayout'
import AdminLots from './admin/Lots'
import AdminProjects from './admin/Projects'
import AdminSite from './admin/Site'
import { createHashRouter, Navigate, Outlet, RouterProvider } from 'react-router-dom'
import { ContactProvider } from './components/ContactProvider'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import Projects from './pages/Projects'

function Layout() {
  return (
    <ContactProvider>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </ContactProvider>
  )
}

// Rutas con `#`: la demo funciona en cualquier hosting sin configurar nada.
const router = createHashRouter([
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: <AdminProjects /> },
      { path: 'proyectos/:projectId', element: <AdminLots /> },
      { path: 'asesores', element: <AdminAdvisors /> },
      { path: 'preguntas', element: <AdminFaqs /> },
      { path: 'sitio', element: <AdminSite /> },
    ],
  },
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/proyectos', element: <Projects /> },
      { path: '/proyectos/:projectId', element: <ProjectDetail /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
