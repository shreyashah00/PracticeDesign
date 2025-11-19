"use client";

import { useState } from "react";
import Navbar from "./components/Navbar";
import Modal from "./components/Modal";
import SignUpModal from "./components/SignUpModal";
import Hero from "./components/Hero";
import Info from "./components/Info";
import ProductTypes from "./components/ProductTypes";
import Footer from "./components/Footer";

export default function HomePage() {
  const [openLogin, setOpenLogin] = useState(false);
  const [openSignup, setOpenSignup] = useState(false);

  return (
    <>
      <Navbar 
        onOpenModal={() => setOpenLogin(true)}
        onOpenSignup={() => setOpenSignup(true)}
      />

      <Modal open={openLogin} onClose={() => setOpenLogin(false)} />
      <SignUpModal open={openSignup} onClose={() => setOpenSignup(false)} />

      <Hero />
      <Info />
      <ProductTypes onOpenSignup={() => setOpenSignup(true)}/>
      <Footer />
    </>
  );
}
