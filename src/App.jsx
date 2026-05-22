import { useState } from "react";
import Navbar from "./components/navbar";
import Home from "./components/home";
import Search  from "./components/Search";
import Detail from "./components/Detail";
import Watchlist from "./components/Watchlist";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "",
          element: <Home />,
        },
        {
          path: "search",
          element: <Search />,
        },
        {
          path: "detail/:id",
          element: <Detail />,
        },
        {
          path: "detail",
          element: <Detail />,
        },
        {
          path: "watchlist",
          element: <Watchlist />, 
        }
       
      ],
    },
  ]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
