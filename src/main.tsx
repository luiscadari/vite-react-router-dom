import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/global.css";
import Home from "./components/Home";
import About from "./components/About";
import Menu from "./components/Menu";
import Posts from "./components/Posts";
import Redirect from "./components/Redirect";
import NotFound from "./components/NotFound";
import Post from "./components/Post";

import { BrowserRouter, Routes, Route } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
    <Menu/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/post" element={<Posts />} >
          <Route path=":id" element={<Post/>}></Route>
        </Route>
        <Route path="/post" element={<Posts />} />
        <Route path="/redirect" element={<Redirect />} />
        <Route path="*" element={<NotFound/>}></Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
