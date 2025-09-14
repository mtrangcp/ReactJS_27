import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import ProductListPage from "../pages/ProductList";
import ProductDetail from "../pages/ProductDetail";
import TaskList from "../pages/TaskList";
import TaskDetail from "../pages/TaskDetail";
import ProductListB4 from "../components/ProductListB4";
import BlogLayout from "../components/BlogLayout";
import PostDetail from "../components/PostDetail";
import Posts from "../components/Posts";
import Header from "../components/Header";
import NotFound from "../pages/NotFound";
import Login from "../pages/Login";
import Register from "../pages/Register";

export const routers = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/about", element: <About /> },
  { path: "/contact", element: <Contact /> },

  // bai 2
  { path: "/product", element: <ProductListPage /> },
  { path: "/product/:id", element: <ProductDetail /> },

  // bai 3
  { path: "/task", element: <TaskList /> },
  { path: "/task/:id", element: <TaskDetail /> },

  // bai 4
  { path: "/products", element: <ProductListB4 /> },

  // bai 5
  {
    path: "/blog",
    element: <BlogLayout />,
    children: [
      { path: "posts", element: <Posts /> },
      { path: "posts/:id", element: <PostDetail /> },
    ],
  },

  // bai 6
  { path: "/bai6/home", element: <Header /> },
  { path: "/bai6/product", element: <Header /> },
  { path: "/bai6/detail", element: <Header /> },

  // bai 7
  { path: "*", element: <NotFound /> },

  // bai 8
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
]);
