import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import RootLayout from "./components/layout/RootLayout";
import HomeIndex from "./pages/home/HomeIndex";
import ShopIndex from "./pages/shop/ShopIndex";
import ErrorIndex from "./components/common/ErrorIndex";
import LoginIndex from "./pages/login/LoginIndex";
import CartIndex from "./pages/cart/CartIndex";
import Registration from "./pages/registration/Registration";
import ContactIndex from "./pages/contact/ContactIndex";
import ProductDetailsIndex from "./pages/productdetails/ProductDetailsIndex";
import CheckoutIndex from "./pages/checkout/CheckoutIndex";
import BlogIndex from "./pages/blog/BlogIndex";
import BlogDetailsIndex from "./pages/blogdetails/BlogDetailsIndex";
import AccountIndex from "./pages/account/AccountIndex";
import ShopBarIndex from "./pages/shopbar/ShopBarIndex";
import PrivacyIndex from "./pages/privacy/PrivacyIndex";
import TermsIndex from "./pages/terms/TermsIndex";


const routes = createRoutesFromElements(
  <Route>
    <Route element={<RootLayout/>}>
      <Route index element={<HomeIndex/>} />
      <Route path='/shop' element={<ShopIndex/>} />
      <Route path='/shop-bar' element={<ShopBarIndex/>} />
      <Route path='/blog' element={<BlogIndex/>} />
      <Route path='/blog/:id' element={<BlogDetailsIndex/>} />
      <Route path='/account' element={<AccountIndex/>} />
      <Route path='/product/:id' element={<ProductDetailsIndex/>} />
      <Route path='/cart' element={<CartIndex/>} />
      <Route path='/checkout' element={<CheckoutIndex/>} />
      <Route path='/login' element={<LoginIndex/>}/>
      <Route path='/registration' element={<Registration/>}/>
      <Route path='/contacts' element={<ContactIndex/>}/>
      <Route path='/privacy-policy' element={<PrivacyIndex/>}/>
      <Route path='/terms-and-conditions' element={<TermsIndex/>}/>
    </Route>
      <Route path='*' element={<ErrorIndex/>} />
  </Route>
);

const router = createBrowserRouter(routes);

function App() {
  
  return (
    <RouterProvider router={router} />
  )
}

export default App
