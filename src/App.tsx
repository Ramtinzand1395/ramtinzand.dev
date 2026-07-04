import { Route, Routes } from "react-router";
import { MainLayout } from "./layout/MainLayout";
import { HomePage } from "./pages/HomePage";

const App = () => (
  <MainLayout>
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  </MainLayout>
);

export default App;
