import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from 'react-router-dom';
import "./styles.css";

import App from "./App";
import TopBar from "./TopBar";
import CardAndPic from "./CardAndPic";
import BodyOfSite from "./BodyOfSite";
import Descriptor from "./Descriptor";
import SlidingMenuProvider from './SlidingMenu';
import { SearchProvider } from './SearchContext';
const root = createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <BrowserRouter>
      <SearchProvider>
        <SlidingMenuProvider>
          <TopBar />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <CardAndPic />
        <br />
        <br />
        <BodyOfSite />
        <br />
        <br />
          <Descriptor />
        </SlidingMenuProvider>
      </SearchProvider>
    </BrowserRouter>
  </StrictMode>
);