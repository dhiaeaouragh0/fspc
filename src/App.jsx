import { lazy, Suspense } from "react"
import { BrowserRouter as Router, Route, Routes } from "react-router-dom"
import ScrollToTop from "./components/ScrollToTop"
import Seo from "./components/Seo"
import Home from "@/pages/Home"
import { CartProvider } from "@/lib/CartContext"
import { StoreProvider } from "@/lib/StoreContext"

// The shop loads when it is opened, so the home page stays light.
const StoreLayout = lazy(() => import("@/components/fs-pc/store/StoreLayout"))
const BoutiqueHome = lazy(() => import("@/pages/boutique/BoutiqueHome"))
const Browse = lazy(() => import("@/pages/boutique/Browse"))
const ProductDetail = lazy(() => import("@/pages/boutique/ProductDetail"))
const Cart = lazy(() => import("@/pages/boutique/Cart"))
const Checkout = lazy(() => import("@/pages/boutique/Checkout"))
const OrderConfirmation = lazy(() => import("@/pages/boutique/OrderConfirmation"))
const About = lazy(() => import("@/pages/boutique/About"))

function App() {
  return (
    <Router>
      <StoreProvider>
        <ScrollToTop />
        <Seo />

        <CartProvider>
          <Suspense fallback={<div className="min-h-screen" />}>
            <Routes>
              <Route path="/" element={<Home />} />

              <Route element={<StoreLayout />}>
                <Route path="/boutique" element={<BoutiqueHome />} />
                <Route path="/boutique/produits" element={<Browse />} />
                <Route path="/produit/:id" element={<ProductDetail />} />
                <Route path="/panier" element={<Cart />} />
                <Route path="/commande" element={<Checkout />} />
                <Route path="/confirmation" element={<OrderConfirmation />} />
                <Route path="/apropos" element={<About />} />
              </Route>

              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </CartProvider>
      </StoreProvider>
    </Router>
  )
}

export default App