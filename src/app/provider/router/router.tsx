
import { createBrowserRouter } from "react-router";
import { Intro } from "../../../pages";
import Teacher from "../../../pages/Teacher/Teacher";
import Student from "../../../pages/Student/Student";
import Admin from "../../../pages/Admin/Admin";



export const router = createBrowserRouter([
  {
    path: '/',
    element: <Intro />,
  },
  {
    path: '/teacher-personal',
    element: <Teacher />,
  },
  {
    path: '/student-personal',
    element: <Student />,
  },
  {
    path: '/admin-personal',
    element: <Admin />,
  }

]);