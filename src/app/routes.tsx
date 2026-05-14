import { createBrowserRouter } from "react-router";
import { SplashScreen } from "./components/SplashScreen";
import { LoginScreen } from "./components/LoginScreen";
import { HomeScreen } from "./components/HomeScreen";
import { LiveStreamingScreen } from "./components/LiveStreamingScreen";
import { ProductDetailScreen } from "./components/ProductDetailScreen";
import { SellerDashboard } from "./components/SellerDashboard";
import { ProfileScreen } from "./components/ProfileScreen";
import { CartScreen } from "./components/CartScreen";
import { CheckoutScreen } from "./components/CheckoutScreen";
import { PaymentScreen } from "./components/PaymentScreen";
import { OrderSuccessScreen } from "./components/OrderSuccessScreen";
import { ScanProductScreen } from "./components/ScanProductScreen";
import { HelpHubScreen } from "./components/HelpHubScreen";
import { ExploreScreen } from "./components/ExploreScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SplashScreen,
  },
  {
    path: "/login",
    Component: LoginScreen,
  },
  {
    path: "/home",
    Component: HomeScreen,
  },
  {
    path: "/live/:id",
    Component: LiveStreamingScreen,
  },
  {
    path: "/product/:id",
    Component: ProductDetailScreen,
  },
  {
    path: "/seller-dashboard",
    Component: SellerDashboard,
  },
  {
    path: "/profile",
    Component: ProfileScreen,
  },
  {
    path: "/cart",
    Component: CartScreen,
  },
  {
    path: "/checkout",
    Component: CheckoutScreen,
  },
  {
    path: "/payment",
    Component: PaymentScreen,
  },
  {
    path: "/order-success",
    Component: OrderSuccessScreen,
  },
  {
    path: "/scan",
    Component: ScanProductScreen,
  },
  {
    path: "/help",
    Component: HelpHubScreen,
  },
  {
    path: "/explore",
    Component: ExploreScreen,
  },
]);
