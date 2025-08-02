import Image from "next/image";
import styles from "./page.module.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import LandingPage from "./LandingPage";


export default function Home() {
  return (
    <StrictMode>
      <LandingPage/>
    </StrictMode>
  );
}
