import { useState } from 'react';
import './App.css'
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom';
import NavBar from './components/NavBar';
import LoginComponent from './components/LoginComponent';
import { AuthService } from './services/AuthService';

const authService = new AuthService();

function App() {
  const [userName, setUserName] = useState<string | undefined>(undefined);
  const router = createBrowserRouter([
    {
      element: (
        <>
          <NavBar userName={userName} />
          <Outlet />
        </>
      ),
      children: [
        {
          path: "/",
          element: <div>Hello world!</div>
        },
        {
          path: "/login",
          element: <LoginComponent authService={authService} setUserNameCb={setUserName} />
        },
        {
          path: "/profile",
          element: <div>Profile page</div>
        },
        {
          path: "/createSpace",
          element: <div>Create Space page</div>
        },
        {
          path: "/spaces",
          element: <div>Spaces Page</div>
        }
      ],
    }
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
