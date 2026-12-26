import { createRoot } from "react-dom/client";
import { createBrowserRouter, redirect } from "react-router";
import { RouterProvider } from "react-router/dom";
import Layout from "./components/Layout";
import Auth from "./components/Auth";
import Blogs from "./components/Blogs";
import Blog from "./components/Blog";
import { auth, getBlogs, getBlog } from "./api";

function guestOnly() {
  if (localStorage.getItem("access_token")) {
    return redirect("/blogs");
  }
  return null;
}

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Auth, loader: guestOnly, action: auth },
      { path: "blogs", Component: Blogs, loader: getBlogs },
      { path: "blogs/:blogId", Component: Blog, loader: getBlog },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
