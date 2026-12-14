import { lazy, Suspense } from "react";
import { useAuth } from "@clerk/react";
import PageLoader from "./components/PageLoader";
import Layout from "./components/Layout";
import { Routes, Route, Navigate } from "react-router";

import HomePage from "./pages/HomePage";
const CartPage = lazy(() => import("./pages/CartPage.jsx"));
const OrdersPage = lazy(() => import("./pages/OrdersPage.jsx"));
const CheckoutReturnPage = lazy(() => import("./pages/CheckoutReturnPage.jsx"));
const ProductDetailPage = lazy(() => import("./pages/ProductDetailPage.jsx"));
const SentryDemoPage = lazy(() =>
  import("./pages/SentryDemoPage.jsx").then((module) => ({ default: module.SentryDemoPage })),
);
const OrderDetailPage = lazy(() => import("./pages/OrderDetailPage.jsx"));
const OrderSummaryPage = lazy(() => import("./pages/OrderSummaryPage.jsx"));
const OrderChatPage = lazy(() => import("./pages/OrderChatPage.jsx"));
const AdminProductsPage = lazy(() => import("./pages/AdminProductsPage.jsx"));
const OrderVideoPage = lazy(() => import("./pages/OrderVideoPage.jsx"));


function App() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) return <PageLoader />;
  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route
            path="/orders"
            element={isSignedIn ? <OrdersPage /> : <Navigate to="/" replace />}
          />
          <Route
            path="/orders/:id/call"
            element={isSignedIn ? <OrderVideoPage /> : <Navigate to="/" replace />}
          />
          <Route path="/checkout/return" element={<CheckoutReturnPage />} />
          <Route path="/demo-sentry" element={<SentryDemoPage />} />
          <Route
            path="/admin"
            element={isSignedIn ? <AdminProductsPage /> : <Navigate to="/" replace />}
          />

          <Route path="/orders/:id" element={<OrderDetailPage />}>
            <Route index element={<OrderSummaryPage />} />
            <Route path="chat" element={<OrderChatPage />} />
          </Route>
        </Routes>
      </Suspense>
    </Layout>
  );
}

export default App;
