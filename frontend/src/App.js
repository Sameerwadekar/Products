import NavBar from './components/NavBar';
import Products from './components/Products';
import { createBrowserRouter, Link, RouterProvider } from 'react-router-dom';
import ProductCategory from './components/ProductCategory';

function App() {
  let router = createBrowserRouter([
    {
      path: "",
      element: (
        <>
          
          <NavBar />
          <Link to={"product-category"}>Product Category</Link>
        </>
      ),
      children: [
        {
          path: "product-category",
          element: <ProductCategory />,
        }
      ],
    },
    {
      path: "/products",
      element: (
        <>
          <NavBar />
          <Products link="https://dummyjson.com/products/" />
        </>
      ),
    },
    {
      path: "/products/category/:categoryName",
      element: (
        <>
          <NavBar />
          <Products link="https://dummyjson.com/products/category/" />
        </>
      ),
    },
    {
      path: "*",
      element: <>404 not Found</>,
    },
  ]);
  return (
    <div className="App">
      <RouterProvider router={router} />
    </div>
  );
}

export default App ;
