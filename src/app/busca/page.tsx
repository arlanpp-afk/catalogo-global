"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, Search, Folder, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import productsData from "@/data/products.json";

interface Product {
  id: string;
  nome: string;
  fabricante: string;
  codigo: string;
  categoria: string;
  descricao: string;
  preco: string;
  imagem: string;
  disponivel: boolean;
  destaque: boolean;
}

export default function BuscaPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [manufacturers, setManufacturers] = useState<string[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const router = useRouter();

  // Carregar dados
  useEffect(() => {
    const data = productsData as Product[];
    setProducts(data);
    
    // Extrair categorias únicas
    const uniqueCategories = Array.from(new Set(data.map(p => p.categoria)));
    setCategories(uniqueCategories);
    
    // Extrair fabricantes únicos
    const uniqueManufacturers = Array.from(new Set(data.map(p => p.fabricante)));
    setManufacturers(uniqueManufacturers);
  }, []);

  // Buscar produtos
  useEffect(() => {
    if (searchTerm.length >= 2) {
      setIsSearching(true);
      const timer = setTimeout(() => {
        const results = products.filter(product =>
          product.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.fabricante.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.categoria.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.descricao.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setSearchResults(results);
        setIsSearching(false);
      }, 300);
      
      return () => clearTimeout(timer);
    } else {
      setSearchResults([]);
      setIsSearching(false);
    }
  }, [searchTerm, products]);

  const handleBack = () => {
    window.history.back();
  };

  const handleCategoryClick = (category: string) => {
    setSearchTerm(category);
  };

  const handleManufacturerClick = (manufacturer: string) => {
    setSearchTerm(manufacturer);
  };

  const handleAddToCart = (product: Product) => {
    // Adicionar ao carrinho (localStorage para persistência)
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find((item: any) => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantidade += 1;
    } else {
      cart.push({
        id: product.id,
        nome: product.nome,
        fabricante: product.fabricante,
        preco: parseFloat(product.preco.replace('R$ ', '').replace('.', '').replace(',', '.')),
        quantidade: 1,
        imagem: product.imagem
      });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Redirecionar para o carrinho
    router.push('/carrinho');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
        <div className="flex items-center space-x-4 px-4 py-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleBack}
            className="text-blue-900 hover:bg-blue-50"
          >
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-blue-900">Busca por Pasta/Linha</h1>
            <p className="text-sm text-gray-600">Encontre produtos por categoria ou fabricante</p>
          </div>
        </div>

        {/* Barra de Busca */}
        <div className="px-4 pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Digite para buscar produtos, categorias, fabricantes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-3 text-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
        </div>
      </header>

      <main className="p-4">
        {/* Resultados da Busca */}
        {searchTerm.length >= 2 && (
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Resultados da Busca
              {!isSearching && ` (${searchResults.length})`}
            </h2>
            
            {isSearching ? (
              <div className="flex items-center justify-center py-8">
                <div className="w-8 h-8 border-4 border-blue-900 border-t-transparent rounded-full animate-spin"></div>
                <span className="ml-3 text-gray-600">Buscando...</span>
              </div>
            ) : searchResults.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {searchResults.map((product) => (
                  <Card key={product.id} className="hover:shadow-lg transition-shadow duration-200">
                    <div className="aspect-video bg-gray-100 overflow-hidden">
                      <img
                        src={product.imagem}
                        alt={product.nome}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base font-semibold text-gray-900 line-clamp-2">
                        {product.nome}
                      </CardTitle>
                      <p className="text-sm text-blue-600 font-medium">
                        {product.fabricante}
                      </p>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {product.descricao}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-blue-900">
                          {product.preco}
                        </span>
                        <Button 
                          size="sm" 
                          className="bg-blue-900 hover:bg-blue-800"
                          onClick={() => handleAddToCart(product)}
                        >
                          Adicionar ao Carrinho
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Nenhum produto encontrado
                </h3>
                <p className="text-gray-600">
                  Tente usar termos diferentes ou navegue pelas categorias abaixo
                </p>
              </div>
            )}
          </div>
        )}

        {/* Categorias */}
        {searchTerm.length < 2 && (
          <>
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Folder className="w-5 h-5 mr-2 text-blue-600" />
                Categorias de Produtos
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {categories.map((category) => (
                  <Card 
                    key={category} 
                    className="hover:shadow-md transition-shadow duration-200 cursor-pointer hover:bg-blue-50"
                    onClick={() => handleCategoryClick(category)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Package className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">{category}</h3>
                          <p className="text-sm text-gray-600">
                            {products.filter(p => p.categoria === category).length} produtos
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Fabricantes */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Package className="w-5 h-5 mr-2 text-blue-600" />
                Fabricantes
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {manufacturers.map((manufacturer) => (
                  <Card 
                    key={manufacturer} 
                    className="hover:shadow-md transition-shadow duration-200 cursor-pointer hover:bg-blue-50"
                    onClick={() => handleManufacturerClick(manufacturer)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                          <Package className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">{manufacturer}</h3>
                          <p className="text-sm text-gray-600">
                            {products.filter(p => p.fabricante === manufacturer).length} produtos
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}