import { createBrowserRouter } from "react-router-dom";

import CoinPage from "../pages/page/Coin";
import CoinsPage from "../pages/page/Coins";
import PricePage from "../pages/page/coin/Price";
import ChartPage from "../pages/page/coin/Chart";
import RootLayout from "../pages/layout/RootLayout";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <RootLayout />,
      children: [
        { index: true, element: <CoinsPage /> },
        {
          path: ":coinId",
          element: <CoinPage />,
          children: [
            { path: "price", element: <PricePage /> },
            { path: "chart", element: <ChartPage /> },
          ],
        },
      ],
    },
  ],
  {
    basename: "/crypto",
  }
);

export default router;
