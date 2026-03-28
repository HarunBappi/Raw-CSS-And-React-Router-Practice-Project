import React, { Suspense } from "react";
import { createBrowserRouter } from "react-router";
import Home from "../Components/Home/Home";
import Root from "../Root";
import Mobiles from "../Components/Mobiles/Mobiles";
import Laptops from "../Components/Laptops/Laptops";
import Users from "../Components/Users/Users";
import VipUsers from "../Components/VipUsers/VipUsers";
import lodingImage from "../assets/logo.png";
import UserDetails from "../Components/UserDetails/UserDetails";
import NotFound from "../Components/NotFound/NotFound";

const vipUsersPromise = fetch(
  "https://jsonplaceholder.typicode.com/users",
).then((res) => res.json());

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <NotFound></NotFound> ,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "mobiles",
        Component: Mobiles,
      },
      {
        path: "laptops",
        Component: Laptops,
      },
      {
        path: "users",
        loader: () => fetch("https://jsonplaceholder.typicode.com/posts"),
        Component: Users,
      },
      {
        path: "vipUsers",
        element: (
          <Suspense
            fallback={
              <div className="spinner-content">
                <img src={lodingImage} alt="spinner" className="spinner" />
                <p>Loading...</p>
              </div>
            }
          >
            <VipUsers vipUsersPromise={vipUsersPromise}></VipUsers>
          </Suspense>
        ),
      },
      {
        path: "user/:userId",
        loader: ({ params }) =>
          fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
        Component: UserDetails,
      },
    //   {
    //     path: "*",
    //     Component: NotFound,
    //   },
    ],
  },
]);

export { router };
