import { ThemeProvider } from "styled-components";
import { RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useContext } from "react";

import router from "./router";
import GlobalStyle from "./styles";
import { themeContext } from "./context/themeContext";
import { darkTheme, lightTheme } from "./styles/theme";

const queryClient = new QueryClient();

function App() {
  const themeCtx = useContext(themeContext);
  const theme = themeCtx.currentTheme === "dark" ? darkTheme : lightTheme;

  return (
    <ThemeProvider theme={theme}>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <GlobalStyle />
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
