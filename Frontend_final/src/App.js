import logo from "./logo.svg";
import "./App.css";
import AppRoutes from "./Routers/AppRoutes";
import { BrowserRouter, useLocation } from "react-router-dom";
import { useEffect } from "react";

function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top on route change
  }, [pathname]);

  return null;
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <ScrollToTopOnRouteChange />
        <AppRoutes />
      </BrowserRouter>
    </div>
  );
}

export default App;
