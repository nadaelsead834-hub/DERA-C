import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import HomeLayout from "./layouts/HomeLayout";
import FoodLayout from "./layouts/FoodLayout";
import DrinksLayout from "./layouts/DrinksLayout";
import Home from "./pages/Home";
import Burger from "./pages/Food/Burger";
import Pizza from "./pages/Food/Pizza";
import Salad from "./pages/Food/Salad";
import Drinks from "./pages/Food/Drinks";

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<HomeLayout />}>
            <Route path="/" element={<Home />} />
          </Route>

          <Route path="/food" element={<FoodLayout />}>
            <Route index element={<Navigate to="burger" replace />} />
            <Route path="burger" element={<Burger />} />
            <Route path="pizza" element={<Pizza />} />
            <Route path="salad" element={<Salad />} />
            <Route path="drinks" element={<Drinks />} />
          </Route>

          <Route path="/drinks" element={<DrinksLayout />}>
            <Route index element={<Drinks />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}