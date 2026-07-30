import React from "react";

// Barcha komponentlarni chaqiramiz
import Header from "./components/Header";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import PropertyGrid from "./components/PropertyGrid";
import PropertySlug from "./components/PropertySlug";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <Header />

      {/* Agar umumiy sahifa bo‘lsa */}
      <Hero />
      <SearchBar />
      <PropertyGrid />

      {/* Agar slug sahifa (alohida joy tafsiloti) bo‘lsa */}
      {/* <PropertySlug /> */}

      {/* Footer */}
      <Footer />
    </div>
  );
}
