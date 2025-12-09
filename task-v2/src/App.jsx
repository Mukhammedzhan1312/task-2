import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Article from "./pages/Article";
import Author from "./pages/Author";
import Technology from "./pages/Technology";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import ForgotPassword from "./pages/ForgotPassword";
import CreateArticle from "./pages/CreateArticle";
import EditArticle from "./pages/EditArticle";
import SearchModal from "./components/SearchModal";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/article" element={<Article />} /> */}
        <Route path="/article/:slug" element={<Article />} />
        {/* <Route path="/author" element={<Author />} /> */}
        <Route path="/author/:authorSlug" element={<Author />} />
        <Route path="/technology" element={<Technology />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/create-article" element={<CreateArticle />} />
        <Route path="/article/:slug/edit" element={<EditArticle />} />
        <Route path="/search" element={<SearchModal />} />

        {/* Потом добавишь другие страницы */}
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
