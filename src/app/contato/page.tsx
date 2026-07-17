export default function Contato() {
  return (
    <div className="bg-stone-50 py-16 px-6 md:px-12 dark:bg-stone-950 min-h-[80vh] flex items-center">
      <div className="max-w-4xl mx-auto w-full space-y-12">
        
        {/* Cabeçalho */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-extrabold text-stone-800 dark:text-stone-100 tracking-tight">
            Entre em Contato
          </h1>
          <p className="text-stone-600 dark:text-stone-400 text-lg max-w-md mx-auto">
            Tem um projeto em mente? Vamos conversar e transformar sua ideia em realidade!
          </p>
          <div className="w-24 h-1 bg-amber-700 mx-auto rounded-full"></div>
        </div>

        {/* Grid de Canais de Atendimento */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          
          {/* Cartão do WhatsApp */}
          <a 
            href="https://wa.me/5511969179820" // <-- Substitua pelo seu WhatsApp real
            target="_blank" 
            rel="noopener noreferrer"
            className="flex flex-col items-center text-center p-8 bg-white dark:bg-stone-900 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-850 hover:shadow-md hover:scale-[1.02] transition-all duration-300 group"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 text-3xl mb-4 group-hover:scale-110 transition-transform">
              💬
            </div>
            <h3 className="text-xl font-bold text-stone-850 dark:text-stone-100">WhatsApp</h3>
            <p className="text-stone-500 dark:text-stone-450 text-sm mt-2">
              Resposta rápida para orçamentos e dúvidas cotidianas.
            </p>
            <span className="text-amber-700 dark:text-amber-500 font-semibold text-sm mt-4 group-hover:underline">
              Iniciar conversa →
            </span>
          </a>

          {/* Cartão do Instagram */}
          <a 
            href="https://instagram.com/marcenariachrisostomo" // <-- Substitua pelo seu link do Instagram real
            target="_blank" 
            rel="noopener noreferrer"
            className="flex flex-col items-center text-center p-8 bg-white dark:bg-stone-900 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-850 hover:shadow-md hover:scale-[1.02] transition-all duration-300 group"
          >
            <div className="w-16 h-16 rounded-full bg-pink-50 dark:bg-pink-950/30 flex items-center justify-center text-pink-600 dark:text-pink-400 text-3xl mb-4 group-hover:scale-110 transition-transform">
              📸
            </div>
            <h3 className="text-xl font-bold text-stone-850 dark:text-stone-100">Instagram</h3>
            <p className="text-stone-500 dark:text-stone-450 text-sm mt-2">
              Acompanhe nossos bastidores, novos projetos e inspirações diárias.
            </p>
            <span className="text-amber-700 dark:text-amber-500 font-semibold text-sm mt-4 group-hover:underline">
              Seguir perfil →
            </span>
          </a>

          {/* Cartão do E-mail */}
          <a 
            href="mailto:contato@marcenariachrisostomo.com" // <-- Substitua pelo seu e-mail real
            className="flex flex-col items-center text-center p-8 bg-white dark:bg-stone-900 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-850 hover:shadow-md hover:scale-[1.02] transition-all duration-300 group"
          >
            <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center text-blue-600 dark:text-blue-400 text-3xl mb-4 group-hover:scale-110 transition-transform">
              ✉️
            </div>
            <h3 className="text-xl font-bold text-stone-850 dark:text-stone-100">E-mail</h3>
            <p className="text-stone-500 dark:text-stone-450 text-sm mt-2">
              Ideal para parcerias corporativas, envio de plantas e grandes projetos.
            </p>
            <span className="text-amber-700 dark:text-amber-500 font-semibold text-sm mt-4 group-hover:underline">
              Enviar mensagem →
            </span>
          </a>

        </div>

        {/* Rodapé Informativo */}
        <div className="bg-stone-100 dark:bg-stone-900/50 p-6 rounded-2xl text-center text-stone-600 dark:text-stone-400 text-sm">
          📍 Atendemos na cidade de São Paulo e região metropolitana. Nossos móveis são produzidos de forma artesanal e sustentável.
        </div>

      </div>
    </div>
  );
}