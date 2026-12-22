const desculpas = {
  tecnica: [
    "Meu carro simplesmente não ligou.",
    "Acabou a luz aqui em casa.",
    "A internet caiu e preciso resolver isso agora.",
    "O aplicativo de transporte cancelou todas as corridas.",
    "O portão eletrônico travou e não abre de jeito nenhum.",
    "Meu celular descarregou e só percebi agora.",
    "O GPS está completamente desorientado.",
    "O elevador do prédio parou de funcionar.",
    "O sistema entrou em manutenção de última hora.",
    "Estou preso esperando um técnico que não chegou."
  ],

  emocional: [
    "Hoje não estou me sentindo emocionalmente bem.",
    "Preciso ficar sozinho para organizar meus pensamentos.",
    "Não estou no clima de socializar hoje.",
    "Meu nível de energia social acabou.",
    "Tive um dia mentalmente muito pesado.",
    "Preciso cuidar um pouco de mim hoje.",
    "Não vou conseguir estar presente emocionalmente.",
    "Estou tentando respeitar meus próprios limites.",
    "Hoje não é um bom dia para reuniões familiares.",
    "Prometi a mim mesmo ouvir meu corpo e minha mente."
  ],

  criativa: [
    "Fui convocado para uma missão surpresa.",
    "Meu gato está passando por um momento existencial difícil.",
    "Prometi para mim mesmo não sair de casa hoje.",
    "Assumi um compromisso que não posso cancelar.",
    "Preciso resolver algo urgente que acabou de surgir.",
    "Me voluntariei para ajudar alguém de última hora.",
    "Estou preso em uma situação inesperada.",
    "Um imprevisto muito improvável aconteceu.",
    "A noite tomou um rumo completamente diferente.",
    "Fui pego por uma responsabilidade não planejada."
  ],

  absurda: [
    "Um pombo roubou minhas chaves.",
    "Confundi a data e já estou de pijama.",
    "O espírito natalino não autorizou minha saída.",
    "Minha árvore de Natal caiu e preciso resolver isso.",
    "Fiquei preso em uma conversa infinita.",
    "O clima conspirou contra meus planos.",
    "Uma renas pediu ajuda e não pude recusar.",
    "Entrei em modo hibernação involuntário.",
    "Fui surpreendido por um evento cósmico inesperado.",
    "A ceia entrou em conflito com meu destino."
  ]
};

function gerarDesculpa() {
  const tipo = document.getElementById("tipo").value;
  const lista = desculpas[tipo];
  const texto = lista[Math.floor(Math.random() * lista.length)];

  const riscos = {
    tecnica: "Risco baixo",
    emocional: "Risco médio",
    criativa: "Risco alto",
    absurda: "Risco extremo"
  };

  document.getElementById("texto").innerText = texto;
  document.getElementById("risco").innerText = riscos[tipo];
  document.getElementById("resultado").style.display = "block";
}