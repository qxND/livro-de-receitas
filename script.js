// Espera a Matrix carregar o DOM (o conteúdo da página) completamente
document.addEventListener("DOMContentLoaded", () => {
    
    // Seleciona todos os ingredientes das duas listas
    const ingredientes = document.querySelectorAll("ul li");

    // Adiciona um "escutador de cliques" em cada um deles
    ingredientes.forEach(ingrediente => {
        ingrediente.addEventListener("click", () => {
            // O 'toggle' funciona como um interruptor liga/desliga.
            // Se não tem a classe 'marcado', ele coloca. Se tem, ele tira.
            ingrediente.classList.toggle("marcado");
        });
    });

});