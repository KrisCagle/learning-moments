import { BrowserRouter, Routes, Route } from "react-router-dom";
import { NavigationBar } from "./components/NavBar";

export const App = () => {
  return (
    <BrowserRouter>
      <>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <NavigationBar />
              </>
            }
          />
        </Routes>
      </>
    </BrowserRouter>
  );
};