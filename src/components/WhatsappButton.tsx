export default function WhatsappButton() {
  // Você pode alterar o número abaixo para o número real depois!
  const phoneNumber = "5511999999999"; 
  const message = encodeURIComponent("Olá! Dei uma olhada no site da marcenaria e gostaria de fazer um orçamento.");
  
  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-3 rounded-full shadow-xl transition-all hover:scale-105 tracking-wide text-sm"
      aria-label="Falar no WhatsApp"
    >
      <span className="mr-2">💬</span> Falar no WhatsApp
    </a>
  );
}