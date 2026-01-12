"use client";

import { ArrowLeft, FileText, Clock, CheckCircle, XCircle, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";

const mockPedidos = [
  {
    id: "PED001",
    data: "2024-01-15",
    status: "aprovado",
    total: "R$ 25.750,00",
    itens: 5,
    cliente: "Indústria ABC Ltda"
  },
  {
    id: "PED002", 
    data: "2024-01-12",
    status: "pendente",
    total: "R$ 8.900,00",
    itens: 3,
    cliente: "Metalúrgica XYZ"
  },
  {
    id: "PED003",
    data: "2024-01-10",
    status: "rejeitado",
    total: "R$ 15.200,00",
    itens: 7,
    cliente: "Fábrica 123 S.A."
  }
];

export default function PedidosPage() {
  const router = useRouter();

  const handleBack = () => {
    window.history.back();
  };

  const contatarWhatsApp = (pedido: any) => {
    const mensagem = `Olá! Gostaria de saber mais informações sobre o pedido ${pedido.id} no valor de ${pedido.total}. Obrigado!`;
    const mensagemCodificada = encodeURIComponent(mensagem);
    const numeroWhatsApp = "5516996199090";
    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensagemCodificada}`;
    window.open(urlWhatsApp, '_blank');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "aprovado":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "pendente":
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case "rejeitado":
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <FileText className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "aprovado":
        return <Badge className="bg-green-100 text-green-800">Aprovado</Badge>;
      case "pendente":
        return <Badge className="bg-yellow-100 text-yellow-800">Pendente</Badge>;
      case "rejeitado":
        return <Badge className="bg-red-100 text-red-800">Rejeitado</Badge>;
      default:
        return <Badge variant="secondary">Desconhecido</Badge>;
    }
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
            <h1 className="text-xl font-bold text-blue-900">Meus Pedidos/Cotações</h1>
            <p className="text-sm text-gray-600">Acompanhe seus pedidos e cotações</p>
          </div>
        </div>
      </header>

      <main className="p-4">
        <div className="space-y-4">
          {mockPedidos.map((pedido) => (
            <Card key={pedido.id} className="hover:shadow-lg transition-shadow duration-200">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold text-gray-900 flex items-center">
                    {getStatusIcon(pedido.status)}
                    <span className="ml-2">Pedido {pedido.id}</span>
                  </CardTitle>
                  {getStatusBadge(pedido.status)}
                </div>
                <p className="text-sm text-gray-600">{pedido.cliente}</p>
              </CardHeader>
              
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-500">Data do Pedido</p>
                    <p className="font-medium">{new Date(pedido.data).toLocaleDateString('pt-BR')}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Total de Itens</p>
                    <p className="font-medium">{pedido.itens} produtos</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Valor Total</p>
                    <p className="text-xl font-bold text-blue-900">{pedido.total}</p>
                  </div>
                  <Button className="bg-blue-900 hover:bg-blue-800">
                    Ver Detalhes
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Estado Vazio */}
        {mockPedidos.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Nenhum pedido encontrado
            </h3>
            <p className="text-gray-600 mb-4">
              Você ainda não fez nenhum pedido ou cotação
            </p>
            <Button 
              className="bg-blue-900 hover:bg-blue-800"
              onClick={() => router.push('/catalogo')}
            >
              Explorar Catálogo
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}