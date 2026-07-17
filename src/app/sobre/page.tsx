import Image from "next/image";

export default function Sobre() {
  return (
    <div className="bg-stone-50 py-16 px-6 md:px-12 dark:bg-stone-950 min-h-screen">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Cabeçalho Principal */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-stone-800 dark:text-stone-100 tracking-tight leading-tight">
            Quem somos nós: Da Paixão pelo Ofício à Arte Sustentável
          </h1>
          <div className="w-24 h-1 bg-amber-700 mx-auto rounded-full"></div>
        </div>

        {/* Bloco de Introdução com a Foto */}
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Lado Esquerdo: Foto do Fundador */}
          <div className="w-full lg:w-2/5 flex justify-center">
            <div className="relative w-[300px] h-[400px] md:w-[350px] md:h-[470px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-stone-900 hover:scale-[1.01] transition-transform duration-300">
              <Image
                src="/michael.jpeg"
                alt="Fundador da Marcenaria Chrisostomo"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>

          {/* Lado Direito: O Começo de Tudo */}
          <div className="flex-1 space-y-6 text-stone-700 dark:text-stone-300 text-lg leading-relaxed">
            <p className="font-medium text-stone-900 dark:text-stone-100 text-xl italic">
              "A Marcenaria Chrisostomo não nasceu em um galpão industrial, mas sim no quintal de uma casa na periferia da zona norte de São Paulo, movida pelo poder do afeto, da natureza e da pura intuição."
            </p>
            
            <h2 className="text-2xl font-bold text-stone-800 dark:text-amber-500 pt-4 flex items-center gap-2">
              🌿 O Começo de Tudo: Um Bonsai e Duas Ferramentas
            </h2>
            
            <p>
              No verão de 2016, após me desligar de uma empresa de turismo, eu aproveitava o início de ano ensolarado para nadar, pedalar pelo meu bairro e recarregar as energias. Nessas andanças, algo me chamou a atenção: a grande quantidade de madeira descartada irregularmente nas calçadas.
            </p>
            <p>
              O estalo definitivo veio quando ganhei de presente do meu pai um pequeno bonsai. Querendo dar um lugar de destaque à planta, decidi agir e, sem nenhuma ferramenta própria, sem nunca ter feito um curso e sem ter um marceneiro amigo ou familiar para me ensinar, peguei emprestados com o meu pai e o meu padrinho apenas <strong className="text-amber-800 dark:text-amber-600">um martelo e um serrote</strong>.
            </p>
            <p>
              Coletei algumas madeiras de pallet (madeira maciça de eucalipto) na rua e, diretamente na calçada da casa do meu pai, montei o meu primeiro suporte de plantas. Ficou uma peça simples e quadrada, bem básica, mas o processo me encantou tanto que logo produzi outros três modelos diferentes.
            </p>
          </div>
        </div>

        {/* Seções de Texto Sequenciais */}
        <div className="space-y-12 text-stone-700 dark:text-stone-300 text-lg leading-relaxed max-w-4xl mx-auto">
          
          {/* Do Improviso ao Primeiro Sofá */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-stone-800 dark:text-amber-500 flex items-center gap-2">
              🚀 Do Improviso ao Primeiro Sofá
            </h2>
            <p>
              Com as fotos desses primeiros quatro suportes em mãos, visitei meu amigo Rodolfo Queiroz, proprietário do restaurante <em>Mise en place</em>. Ele adorou as peças e sugeriu que eu começasse a vendê-las. De início, recusei — afinal, minha carreira era no turismo.
            </p>
            <p>
              Porém, quatro semanas depois da referida visita, o Rodolfo me encomendou um painel suspenso de plantas em pallet para o seu restaurante. O trabalho ficou exposto na parede do restaurante e começou a atrair potenciais clientes. Através daí, conquistei minha primeira encomenda de peso: <strong>um sofá de pallet</strong>, seguido logo depois por um <strong>aparador</strong> para a mesma cliente.
            </p>
            <p className="bg-stone-100 dark:bg-stone-900 p-6 rounded-xl border-l-4 border-amber-700 italic">
              Para dominar a técnica da marcenaria no meu tempo livre, adotei uma estratégia criativa de design e marketing: construí 5 móveis rústicos em miniatura (mesa, cadeira, poltrona, escrivaninha e um pequeno armário) e fotografei as miniaturas de forma estratégica no gramado do parque da região, fazendo-as parecer móveis em tamanho real. O retorno nas redes sociais foi imediato, o fluxo de clientes cresceu, abri minha microempresa (MEI) e fechei definitivamente as portas para o mercado de turismo.
            </p>
          </section>

          {/* Sustentabilidade e Autonomia */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-stone-800 dark:text-amber-500 flex items-center gap-2">
              🛠️ A Empresa de Um Homem Só: Sustentabilidade e Autonomia
            </h2>
            <p>
              Criar a Marcenaria Chrisostomo significou aprender a ser uma empresa inteira em um único corpo. Há 10 anos, sou eu quem cuida de cada engrenagem desse sonho:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              <li className="bg-white dark:bg-stone-900 p-6 rounded-xl shadow-sm border border-stone-150 dark:border-stone-800">
                <strong className="text-amber-800 dark:text-amber-600 block text-lg mb-2">Design e Produção</strong>
                Criação de peças exclusivas e execução manual atenta a cada detalhe.
              </li>
              <li className="bg-white dark:bg-stone-900 p-6 rounded-xl shadow-sm border border-stone-150 dark:border-stone-800">
                <strong className="text-amber-800 dark:text-amber-600 block text-lg mb-2">Gestão de Processos</strong>
                Compra de matéria-prima, controle de tempo, limpeza e organização do espaço.
              </li>
              <li className="bg-white dark:bg-stone-900 p-6 rounded-xl shadow-sm border border-stone-150 dark:border-stone-800">
                <strong className="text-amber-800 dark:text-amber-600 block text-lg mb-2">Comercial e Atendimento</strong>
                Divulgação nas redes sociais, visitas técnicas, vendas e a instalação final na casa de cada comprador.
              </li>
            </ul>
            <p className="pt-4 text-center font-medium text-stone-800 dark:text-stone-200">
              Tudo isso mantendo o foco em um pilar inegociável: <strong>a sustentabilidade</strong>. O reaproveitamento da madeira de pallet e o respeito à matéria-prima dão vida a um trabalho genuinamente rústico, sustentável e de altíssimo nível.
            </p>
          </section>

          {/* Arte, Educação e Solidariedade */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-stone-800 dark:text-amber-500 flex items-center gap-2">
              🎨 Um Espaço Multi Criativo, Arte e Educação
            </h2>
            <p>
              Ao longo desta década de história, o que começou com um serrote emprestado se transformou em uma trajetória de grande impacto social, artístico e educacional:
            </p>
            <div className="space-y-4 pl-4 border-l-2 border-stone-200 dark:border-stone-800">
              <p>
                📌 <strong>Produção de Alto Nível:</strong> Mais de 1000 móveis rústicos desenvolvidos, incluindo projetos comerciais, residenciais, brinquedos infantis, cenografias e máscaras corporativas.
              </p>
              <p>
                📌 <strong>Ensino e Compartilhamento:</strong> Ministrei oficinas práticas de produção de móveis de pallet, dei workshops sobre móveis rústicos artesanais e ensinei dezenas de pessoas sobre os fundamentos básicos do trabalho com madeira de eucalipto.
              </p>
              <p>
                📌 <strong>Artes Plásticas e Manuais:</strong> Desenvolvimento de habilidades com materiais diversos (vidro, papelão, cola quente, plástico) e criação de uma linha autoral de <em>biojoias</em>.
              </p>
              <p>
                📌 <strong>Pirogravura e Solidariedade:</strong> Realização de mais de 15 exposições de quadros de arte em pirogravura, além de participação ativa em ações sociais, coletivos artísticos e leilões beneficentes.
              </p>
            </div>
          </section>

          {/* Marcenaria Chrisostomo, Hoje */}
          <section className="bg-stone-900 text-stone-100 p-8 rounded-2xl space-y-4 shadow-xl text-center">
            <h2 className="text-2xl font-bold text-amber-500">
              🏆 Marcenaria Chrisostomo, Hoje
            </h2>
            <p className="max-w-2xl mx-auto">
              Atualmente, a Marcenaria Chrisostomo deixou de ser apenas uma oficina de móveis rústicos planejados. Ela se consolidou como um <strong>"espaço multi criativo"</strong> para o entendimento, criação e expansão de aprendizados sobre artes plásticas e manuais em geral.
            </p>
            <p className="max-w-2xl mx-auto font-semibold text-amber-400">
              Com orgulho, consolido-me hoje como um dos principais artesãos marceneiros da cidade de São Paulo, provando que é possível unir design sofisticado, marcenaria fina, sustentabilidade e a força do trabalho feito à mão.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}