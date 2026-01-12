"use client";

import { useSearchParams, useRouter } from "next/navigation";
import productsData from "@/data/products.json";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function CotacaoPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const produtoId = searchParams.get("produto");

  const product = (productsData as any[]).find(p => p.id === produtoId);

  if (!product) {
    return <div className="p-6">Produto não encontrado.</div>;
  }

  const mensagemWhatsapp = encodeURIComponent(
    `Olá! Gostaria de solicitar cotação:\n\n` +
    `Produto: ${product.nome}\n` +
    `Fabricante: ${product.fabricante}\n` +
    `Código: ${product.codigo}\n` +
    `Valor: ${product.preco}`
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      
      <Button
        variant="ghost"
        onClick={() => router.back()}
        className="mb-4 text-blue-900"
      >
        <ArrowLeft className="mr-2 w-4 h-4" />
        Voltar
      </Button>

      <div className="bg-white rounded-xl shadow p-4">
        <div className="flex gap-4">
          <img
            src={product.imagem}
            className="w-28 h-28 object-cover rounded"
          />
          <div>
            <h2 className="font-bold text-lg">{product.nome}</h2>
            <p className="text-sm text-blue-600">{product.fabricante}</p>
            <p className="text-sm text-gray-500">Código: {product.codigo}</p>
            <p className="font-bold text-blue-900 mt-2">{product.preco}</p>
          </div>
        </div>

        <Button
          className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white text-lg"
          onClick={() =>
            window.open(
              `https://wa.me/5516996199090?text=${mensagemWhatsapp}`,
              "_blank"
            )
          }
        >
          Enviar Cotação via WhatsApp
        </Button>
      </div>
    </div>
  );
}
