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
    "Estou preso esperando um técnico que não chegou.",
    "A bateria do carro descarregou e estou aguardando uma assistência.",
    "Meu computador travou durante uma atualização e preciso recuperar um arquivo.",
    "O encanamento apresentou um vazamento e estou esperando o conserto.",
    "A fechadura eletrônica parou de reconhecer a senha.",
    "A conexão da videochamada de trabalho caiu e preciso resolver o problema.",
    "O aplicativo do banco bloqueou meu acesso e estou tentando falar com o suporte.",
    "O ônibus ficou parado por causa de uma falha mecânica.",
    "O disjuntor caiu e estou verificando o problema elétrico."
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
    "Prometi a mim mesmo ouvir meu corpo e minha mente.",
    "Estou precisando de uma noite tranquila para recuperar minhas energias.",
    "Ando sobrecarregado e preciso de um tempo sem compromissos.",
    "Hoje prefiro ficar em um ambiente em que me sinta mais confortável.",
    "Preciso de um tempo para processar algumas coisas que aconteceram.",
    "Não quero ir sem conseguir aproveitar a companhia de vocês.",
    "Estou me sentindo ansioso e preciso cuidar disso com calma.",
    "Percebi que preciso descansar em vez de assumir mais um compromisso.",
    "Hoje quero respeitar minha necessidade de ficar mais recolhido."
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
    "Fui pego por uma responsabilidade não planejada.",
    "Aceitei cuidar de uma planta rara que não pode ficar sozinha esta noite.",
    "Estou ajudando um vizinho a montar uma estante que veio sem manual.",
    "Meu projeto de organizar as fotos antigas saiu do controle.",
    "Fui escolhido para testar uma receita de família que exige atenção total.",
    "Estou tentando resgatar um balão que ficou preso no telhado.",
    "Prometi terminar um quebra-cabeça antes que alguém encontre a peça que falta.",
    "Comecei a procurar uma encomenda e acabei reorganizando a casa inteira.",
    "Preciso acompanhar uma entrega que pode chegar a qualquer momento."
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
    "A ceia entrou em conflito com meu destino.",
    "Meu sofá me declarou hóspede honorário e não aceita minha saída.",
    "Um duende confiscou meus sapatos por excesso de espírito natalino.",
    "Minha sombra saiu sem mim e agora preciso esperar ela voltar.",
    "Um portal para o Polo Norte apareceu no corredor e estou aguardando instruções.",
    "Meu calendário jurou que hoje é terça-feira e se recusa a cooperar.",
    "Fui desafiado para uma partida de xadrez por três pinguins.",
    "A gravidade aumentou só no meu bairro e sair ficou impossível.",
    "Meu despertador tocou para o ano que vem e bagunçou toda a programação."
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
