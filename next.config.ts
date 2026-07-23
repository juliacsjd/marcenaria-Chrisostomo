import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // Gera o build como site estático (HTML, CSS e JS)
  basePath: "/marcenaria-Chrisostomo", // Subcaminho exigido pelo GitHub Pages para esse repositório
  images: {
    unoptimized: true, // Desativa a otimização de imagem do servidor do Next (necessário no GitHub Pages)
  },
};

export default nextConfig;