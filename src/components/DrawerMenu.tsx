"use client";

import { 
  Home, 
  Search, 
  FileText, 
  ShoppingCart, 
  Info, 
  UserPlus, 
  Mail, 
  Building, 
  Share2, 
  Shield, 
  BookOpen, 
  Globe,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface DrawerMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: string) => void;
}

const menuItems = [
  { id: "home", label: "Início", icon: Home, route: "/" },
  { id: "busca", label: "Busca por Pasta/Linha", icon: Search, route: "/busca" },
  { id: "pedidos", label: "Meus Pedidos/Cotações", icon: FileText, route: "/pedidos" },
  { id: "carrinho", label: "Carrinho", icon: ShoppingCart, route: "/carrinho" },
  { id: "informativos", label: "Informativos", icon: Info, route: "/informativos" },
  { id: "cadastro", label: "Cadastrar Cliente", icon: UserPlus, route: "/cadastro" },
  { id: "contato", label: "Contato", icon: Mail, route: "/contato" },
  { id: "sobre", label: "Sobre a Global Representação", icon: Building, route: "/sobre" },
  { id: "compartilhar", label: "Compartilhar o App", icon: Share2, route: "/compartilhar" },
  { id: "privacidade", label: "Política de Privacidade", icon: Shield, route: "/privacidade" },
  { id: "catalogo-info", label: "Sobre o Catálogo", icon: BookOpen, route: "/catalogo-info" },
  { id: "idioma", label: "Alterar Idioma", icon: Globe, route: "/idioma" }
];

export default function DrawerMenu({ isOpen, onClose, onNavigate }: DrawerMenuProps) {
  const handleItemClick = (route: string) => {
    onNavigate(route);
    onClose();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Global Representação - Catálogo Eletrônico',
          text: 'Confira o catálogo eletrônico da Global Representação',
          url: window.location.origin
        });
      } catch (error) {
        console.log('Erro ao compartilhar:', error);
      }
    } else {
      // Fallback para navegadores que não suportam Web Share API
      navigator.clipboard.writeText(window.location.origin);
      alert('Link copiado para a área de transferência!');
    }
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Drawer Menu - Direita para Esquerda */}
      <div
        className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header do Menu */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-800 p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold">GLOBAL</h3>
                <p className="text-sm opacity-90">REPRESENTAÇÃO</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-white hover:bg-white hover:bg-opacity-20"
            >
              <X className="w-6 h-6" />
            </Button>
          </div>
          <p className="text-sm opacity-80">
            Catálogo Eletrônico Profissional
          </p>
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-4">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (item.id === "compartilhar") {
                      handleShare();
                    } else {
                      handleItemClick(item.route);
                    }
                  }}
                  className="w-full flex items-center space-x-3 px-4 py-3 text-left text-gray-700 hover:bg-blue-50 hover:text-blue-900 rounded-lg transition-colors duration-200 group"
                >
                  <IconComponent className="w-5 h-5 text-gray-500 group-hover:text-blue-600" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer do Menu */}
        <div className="border-t border-gray-200 p-4">
          <div className="text-center">
            <p className="text-xs text-gray-500 mb-2">
              Global Representação
            </p>
            <p className="text-xs text-gray-400">
              Versão 1.0 • 2024
            </p>
          </div>
        </div>
      </div>
    </>
  );
}