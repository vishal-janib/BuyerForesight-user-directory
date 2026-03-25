import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomeScreen from "./components/HomeScreen";
import DetailView from "./components/DetailView";
import "./App.css";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/details/:id" element={<DetailView />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
