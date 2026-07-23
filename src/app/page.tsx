import Image from "next/image";

// Ajustado para apontar para a pasta public na raiz do projeto
import comodaImg from "../../public/comoda.jpeg";
import fruteiraImg from "../../public/fruteira.jpeg";
import rackImg from "../../public/rack.jpeg";
import sofaImg from "../../public/sofa.jpeg";

export default function Home() {
  const produtos = [
    { src: comodaImg, alt: "Cômoda de madeira" },
    { src: fruteiraImg, alt: "Fruteira de madeira" },
    { src: rackImg, alt: "Rack de TV em madeira" },
    { src: sofaImg, alt: "Sofá sob medida" },
  ];

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-stone-950 min-h-[80vh]">
      <main className="flex flex-1 w-full max-w-6xl flex-col lg:flex-row items-center justify-between py-16 px-8 bg-white dark:bg-stone-900 rounded-lg shadow-sm gap-12 sm:items-center">
        
        {/* Lado Esquerdo: Texto de Boas-vindas */}
        <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left flex-1 w-full">
          <h1 className="max-w-md text-4xl font-bold leading-tight tracking-tight text-stone-800 dark:text-zinc-50">
            Móveis Planejados com Acabamento Impecável
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-stone-600 dark:text-zinc-300">
            Transformamos madeira em arte e realizamos o sonho do seu ambiente sob medida. 
            Design exclusivo, durabilidade e sofisticação para a sua casa ou escritório.
          </p>
          
          <div className="flex flex-col gap-4 text-base font-medium sm:flex-row pt-4">
            <a
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-amber-700 text-white transition-colors hover:bg-amber-800 px-8 md:w-auto"
              href="https://wa.me/11969179820"
              target="_blank"
              rel="noopener noreferrer"
            >
              Solicitar Orçamento
            </a>
          </div>
        </div>

        {/* Lado Direito: Grade 2x2 com as 4 Fotos */}
        <div className="flex-1 w-full grid grid-cols-2 gap-4 h-[350px] md:h-[450px]">
          {produtos.map((produto, index) => (
            <div 
              key={index} 
              className="relative rounded-2xl overflow-hidden shadow-md border border-stone-100 dark:border-stone-800 hover:scale-[1.02] transition-transform duration-300"
            >
              <Image
                src={produto.src}
                alt={produto.alt}
                fill
                priority={index < 2}
                className="object-cover"
              />
            </div>
          ))}
        </div>

      </main>
    </div>
  );
}