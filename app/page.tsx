"use client";

import React, { useState, useMemo } from 'react';
import { ShoppingCart, Menu, Search, Heart, Moon, Sun, X } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useTheme } from "next-themes";

const PRODUCTS = [
  { id: 1, name: "Nike Air Force 1 '07", category: "Men's Shoes", price: 115, tag: "Best Seller", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070" },
  { id: 2, name: "Nike Dunk Low Retro", category: "Men's Shoes", price: 125, tag: null, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1964" },
  { id: 3, name: "Nike Zoom Vomero 5", category: "Women's Shoes", price: 160, tag: "New Arrival", image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=1920" },
  { id: 4, name: "Air Jordan 1 Low", category: "Men's Shoes", price: 115, tag: "Trending", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1974" },
  { id: 5, name: "Nike Blazer Mid '77", category: "Vintage Style", price: 105, tag: null, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1996" },
  { id: 6, name: "Nike Metcon 9", category: "Training Shoes", price: 150, tag: "New", image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=2070" },
];

export default function NikeLandingPage() {
  const { theme, setTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-black dark:text-white transition-colors duration-300">
      
      {/* --- NAVIGATION --- */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md flex items-center justify-between px-6 py-4 md:px-12 border-b border-gray-100 dark:border-zinc-800">
        <div className="flex items-center gap-8">
          <svg className="w-12 h-12 md:w-16 md:h-16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21 12l-18 6 3-12 15 6z" />
          </svg>
          <div className="hidden lg:flex gap-6 font-bold text-sm uppercase italic">
            <a href="#" className="hover:opacity-60">New</a>
            <a href="#" className="hover:opacity-60">Men</a>
            <a href="#" className="hover:opacity-60">Women</a>
            <a href="#" className="hover:opacity-60">Sale</a>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          {/* Functional Search Bar */}
          <div className="relative flex items-center">
            {isSearchOpen ? (
              <div className="absolute right-0 flex items-center bg-gray-100 dark:bg-zinc-800 rounded-full px-3 py-1 animate-in fade-in zoom-in duration-200">
                <input 
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search shoes..." 
                  className="bg-transparent border-none focus:ring-0 text-sm w-32 md:w-60"
                />
                <X className="h-4 w-4 cursor-pointer" onClick={() => {setIsSearchOpen(false); setSearchQuery("");}} />
              </div>
            ) : (
              <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(true)}>
                <Search className="h-5 w-5" />
              </Button>
            )}
          </div>

          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>

          <Heart className="h-5 w-5 cursor-pointer hidden sm:block" />
          <ShoppingCart className="h-5 w-5 cursor-pointer" />
          <Menu className="h-5 w-5 lg:hidden cursor-pointer" />
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="px-6 py-4">
        <div className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden rounded-3xl">
          <img 
            src="https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2070" 
            alt="Hero" 
            className="object-cover w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8 md:p-20 text-white">
            <h1 className="text-5xl md:text-8xl font-black italic uppercase leading-[0.9] mb-6">
              Win On <br /> The Edge
            </h1>
            <Button className="w-fit rounded-full bg-white text-black hover:bg-gray-200 px-8 py-6 text-lg font-bold">
              Shop Air Max
            </Button>
          </div>
        </div>
      </section>

      {/* --- PRODUCT GRID --- */}
      <section className="px-6 py-16 md:px-12">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-2xl font-black italic uppercase">Featured Products</h2>
            <p className="text-gray-500 dark:text-zinc-400 text-sm">Showing {filteredProducts.length} results</p>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="border-none shadow-none bg-transparent group cursor-pointer">
                <CardContent className="p-0 overflow-hidden bg-zinc-100 dark:bg-zinc-900 rounded-xl aspect-square relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                  />
                  {product.tag && (
                    <Badge className="absolute top-4 left-4 bg-white dark:bg-black text-black dark:text-white border-none font-bold">
                      {product.tag}
                    </Badge>
                  )}
                </CardContent>
                <div className="mt-4 flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg leading-tight">{product.name}</h3>
                    <p className="text-zinc-500 dark:text-zinc-400 text-sm">{product.category}</p>
                  </div>
                  <p className="font-bold text-lg">${product.price}</p>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl">
            <p className="text-zinc-500">No shoes found for "{searchQuery}"</p>
          </div>
        )}
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-zinc-950 text-white py-12 px-12 mt-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-7xl mx-auto">
          <div className="flex flex-col gap-2 font-black uppercase italic text-sm">
            <a href="#">Find a Store</a>
            <a href="#">Become a Member</a>
            <a href="#">Send Feedback</a>
          </div>
          <div className="text-zinc-400 text-xs flex flex-col gap-3">
            <p className="text-white font-bold uppercase">Get Help</p>
            <a href="#">Order Status</a>
            <a href="#">Shipping</a>
            <a href="#">Returns</a>
          </div>
        </div>
      </footer>
    </div>
  );
}