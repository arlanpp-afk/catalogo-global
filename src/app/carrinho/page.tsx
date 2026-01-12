"use client";

import { ArrowLeft, ShoppingCart, Trash2, Plus, Minus, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState, useEffect } from "react";

export default function CarrinhoPage() {
  const [itens, setItens] = useState<any[]>([]);

  // Carregar itens do localStorage
  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setItens(cart);
  }, []);

  // Salvar no localStorage sempre que itens mudarem
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(itens));
  }, [itens]);

  const handleBack = () => {
    window.history.back();
  };

  const updateQuantidade = (id: string, novaQuantidade: number) => {
    if (novaQuantidade <= 0) {
      removeItem(id);
      return;
    }
    
    setItens(itens.map(item => 
      item.id === id ? { ...item, quantidade: novaQuantidade } : item
    ));
  };

  const removeItem = (id: string) => {
    setItens(itens.filter(item => item.id !== id));
  };

  const calcularTotal = () => {
    return itens.reduce((total, item) => total + (item.preco * item.quantidade), 0);
  };

  const formatarPreco = (preco: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(preco);
  };

  const enviarWhatsApp = () => {
    if (itens.length === 0) {
      alert('Carrinho vazio! Adicione produtos antes de solicitar cotação.');
      return;
    }

    // Montar mensagem do WhatsApp
    let mensagem = `*SOLICITAÇÃO DE COTAÇÃO - GLOBAL REPRESENTAÇÃO*\n\n`;
    mensagem += `Olá! Gostaria de solicitar uma cotação para os seguintes produtos:\n\n`;
    
    itens.forEach((item, index) => {
      mensagem += `*${index + 1}. ${item.nome}*\n`;
      mensagem += `   Fabricante: ${item.fabricante}\n`;
      mensagem += `   Quantidade: ${item.quantidade}\n`;
      mensagem += `   Valor unitário: ${formatarPreco(item.preco)}\n`;
      mensagem += `   Subtotal: ${formatarPreco(item.preco * item.quantidade)}\n\n`;
    });
    
    mensagem += `*VALOR TOTAL: ${formatarPreco(calcularTotal())}*\n\n`;
    mensagem += `Aguardo retorno com a cotação oficial.\n`;
    mensagem += `Obrigado!`;

    // Codificar mensagem para URL
    const mensagemCodificada = encodeURIComponent(mensagem);
    const numeroWhatsApp = "5516996199090"; // Número com código do país
    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensagemCodificada}`;
    
    // Abrir WhatsApp
    window.open(urlWhatsApp, '_blank');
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
          <div>
            <h1 className="text-xl font-bold text-blue-900">Carrinho</h1>
            <p className="text-sm text-gray-600">{itens.length} itens no carrinho</p>
          </div>
        </div>
      </header>

      <main className="p-4">
        {itens.length > 0 ? (
          <>
            {/* Itens do Carrinho */}
            <div className="space-y-4 mb-6">
              {itens.map((item) => (
                <Card key={item.id} className="hover:shadow-lg transition-shadow duration-200">
                  <CardContent className="p-4">
                    <div className="flex space-x-4">
                      <img
                        src={item.imagem}
                        alt={item.nome}
                        className="w-20 h-20 object-cover bg-gray-100 rounded-lg"
                      />
                      
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">
                          {item.nome}
                        </h3>
                        <p className="text-sm text-blue-600 mb-2">
                          {item.fabricante}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantidade(item.id, item.quantidade - 1)}
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="font-medium w-8 text-center">
                              {item.quantidade}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantidade(item.id, item.quantidade + 1)}
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                          
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-red-600 hover:bg-red-50"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                        
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-sm text-gray-500">
                            {formatarPreco(item.preco)} cada
                          </span>
                          <span className="font-bold text-blue-900">
                            {formatarPreco(item.preco * item.quantidade)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Resumo do Pedido */}
            <Card className="sticky bottom-4 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span>Subtotal ({itens.length} itens)</span>
                    <span>{formatarPreco(calcularTotal())}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Frete</span>
                    <span>A calcular</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-blue-900">{formatarPreco(calcularTotal())}</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Button 
                    className="w-full bg-green-600 hover:bg-green-700 h-12 text-lg flex items-center justify-center space-x-2"
                    onClick={enviarWhatsApp}
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Enviar Cotação via WhatsApp</span>
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full h-10 text-blue-900 border-blue-900 hover:bg-blue-50"
                    onClick={() => setItens([])}
                  >
                    Limpar Carrinho
                  </Button>
                </div>
              </CardContent>
            </Card>
          </>
        ) : (
          /* Carrinho Vazio */
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Seu carrinho está vazio
            </h3>
            <p className="text-gray-600 mb-4">
              Adicione produtos do catálogo para começar
            </p>
            <Button 
              className="bg-blue-900 hover:bg-blue-800"
              onClick={() => window.history.back()}
            >
              Explorar Catálogo
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}