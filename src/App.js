import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router";
import Header from "./components/Header";
import Body from "./components/Body";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import NotFoundPage from "./components/NotFoundPage";
import Cart from "./components/Cart";
import RestaurentMenu from "./components/RestaurentMenu";
import { lazy, Suspense } from "react";
import userContext from "../src/utils/userContext";
import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import appStore from "./store/appStore";

const App = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    //API call to get Login User Data
    const loginUser = {
      name: "Santhi",
      email: "santhi@example.com",
      role: "admin",
      location: "India",
    };
    setUser(loginUser);
  }, []);

  return (
    <Provider store={appStore}>
      <div className="flex flex-col h-full w-full">
        <userContext.Provider value={{ user, setUser }}>
          <Header />
          <Outlet />
          <Footer />
        </userContext.Provider>
      </div>
    </Provider>
  );
};

const About = lazy(() => import("./components/About"));

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Body />,
      },
      {
        path: "/about",
        element: (
          <Suspense fallback={<h1>Loading...</h1>}>
            <About />
          </Suspense>
        ),
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/restaurant/:restaurentId",
        element: <RestaurentMenu />,
      },
    ],
    errorElement: <NotFoundPage />,
  },
]);

//ReactDOM will replace the rooot element with the heading
const root = ReactDOM.createRoot(document.getElementById("root"));

//When we render then it becoms an dom element
root.render(<RouterProvider router={appRouter} />);
