import "./App.css";
import Layout from "./components/Layout";
import Register from "./features/auth/Register";
import Login from "./features/auth/Login";
import { Route, Routes } from "react-router-dom";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Login></Login>} />
        <Route path="register" element={<Register></Register>} />
      </Route>
    </Routes>
  );
}

export default App;
