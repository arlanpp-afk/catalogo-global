"use client";

import { useState } from "react";
import { Menu, Search, Star, List, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import DrawerMenu from "@/components/DrawerMenu";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();

  const handleNavigate = (route: string) => {
    router.push(route);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white relative overflow-hidden">
      {/* Background Pattern - Marca d'água abstrata */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute bottom-0 right-0 w-96 h-96">
          <div className="w-full h-full rounded-full border-8 border-blue-900 opacity-20"></div>
          <div className="absolute top-8 left-8 w-80 h-80 rounded-full border-4 border-blue-700 opacity-15"></div>
          <div className="absolute top-16 left-16 w-64 h-64 rounded-full border-2 border-blue-500 opacity-10"></div>
        </div>
        <div className="absolute top-20 left-10 w-32 h-32 opacity-10">
          <div className="grid grid-cols-3 gap-2 w-full h-full">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="bg-blue-900 rounded-sm"></div>
            ))}
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="relative z-10 bg-white shadow-sm border-b border-gray-200">
        <div className="flex items-center justify-between px-6 py-4">
          {/* Logo Global Representação */}
          <div className="flex-1 flex justify-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div className="text-center">
                <h1 className="text-xl font-bold text-blue-900 tracking-wide">
                  GLOBAL
                </h1>
                <p className="text-sm font-semibold text-blue-700 -mt-1">
                  REPRESENTAÇÃO
                </p>
              </div>
            </div>
          </div>
          
          {/* Menu Hamburguer */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-blue-900 hover:bg-blue-50"
          >
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 relative z-10">
        {/* Logo Principal */}
        <div className="mb-12 text-center">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center shadow-lg">
              <Globe className="w-10 h-10 text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-blue-900 mb-2">
            GLOBAL REPRESENTAÇÃO
          </h2>
          <p className="text-blue-700 text-lg font-medium">
            Catálogo Eletrônico Profissional
          </p>
        </div>

        {/* Botões Principais */}
        <div className="w-full max-w-sm space-y-4">
          {/* Pesquisar Produtos */}
          <Button
            className="w-full h-16 bg-blue-900 hover:bg-blue-800 text-white text-lg font-semibold rounded-xl shadow-lg transition-all duration-200 hover:shadow-xl"
            onClick={() => handleNavigate("/busca")}
          >
            <div className="flex items-center justify-between w-full px-4">
              <span>PESQUISAR PRODUTOS</span>
              <Search className="w-6 h-6" />
            </div>
          </Button>

          {/* Lançamentos / Destaques */}
          <Button
            className="w-full h-16 bg-blue-900 hover:bg-blue-800 text-white text-lg font-semibold rounded-xl shadow-lg transition-all duration-200 hover:shadow-xl"
            onClick={() => handleNavigate("/catalogo?filter=destaques")}
          >
            <div className="flex items-center justify-between w-full px-4">
              <span>LANÇAMENTOS / DESTAQUES</span>
              <Star className="w-6 h-6" />
            </div>
          </Button>

          {/* Catálogo Completo */}
          <Button
            className="w-full h-16 bg-blue-900 hover:bg-blue-800 text-white text-lg font-semibold rounded-xl shadow-lg transition-all duration-200 hover:shadow-xl"
            onClick={() => handleNavigate("/catalogo")}
          >
            <div className="flex items-center justify-between w-full px-4">
              <span>CATÁLOGO COMPLETO</span>
              <List className="w-6 h-6" />
            </div>
          </Button>
        </div>

        {/* Informações Adicionais */}
        <div className="mt-12 text-center">
          <p className="text-blue-600 text-sm">
            Versão 1.0 • Desenvolvido para representantes comerciais
          </p>
        </div>
      </main>

      {/* Drawer Menu */}
      <DrawerMenu 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}