// ============================================================
// BANCO DE DADOS MODULAR – AULAS E ATIVIDADES AVALIATIVAS
// Cada item aponta para seu próprio arquivo HTML.
// Para adicionar uma nova aula, crie o arquivo em /aulas/
// e adicione a entrada aqui.
// ============================================================

window.AULAS_DATA = [
  {
    id: 1,
    numero: "01",
    titulo: "Acolhimento, Instruções Iniciais e Introdução ao Pensamento Computacional",
    arquivo: "aulas/aula-01/aula-01.html",
    slides: "slides-aula-01.html",
    materiais: [
      { url: "#", label: "Leitura Complementar", tipo: "PDF" },
      { url: "#", label: "Vídeo para discussão", tipo: "MP4" }
    ],
    atividadeFixacao: { url: "quiz-aula-01.html", label: "Quiz de fixação 01", tipo: "ONLINE" }
  },
  {
    id: 2,
    numero: "02",
    titulo: "Novo Assunto (a definir)",
    arquivo: "aulas/aula-02/aula-02.html"
  }/*,
  {
    id: 3,
    numero: "03",
    titulo: "Funções e Procedimentos",
    arquivo: "aulas/aula-03/aula-03.html"
  },
  {
    id: 4,
    numero: "04",
    titulo: "Estruturas de Dados I",
    arquivo: "aulas/aula-04/aula-04.html"
  },
  {
    id: 5,
    numero: "05",
    titulo: "Estruturas de Dados II: Listas Encadeadas",
    arquivo: "aulas/aula-05/aula-05.html"
  },
  {
    id: 6,
    numero: "06",
    titulo: "Algoritmos de Ordenação e Busca",
    arquivo: "aulas/aula-06/aula-06.html"
  } */
];

window.AVALIACOES_DATA = [
  {
    id: 1,
    tipo: "Avaliação A1",
    data: "a definir",
    titulo: "Avaliação presencial com questões discursivas.",
    peso: "Valor: 30 pontos",
    descricao: "Conteúdo: a definir",
    arquivo: "Documento com mais detalhes será disponibilizado em breve" //"avaliacoes/avaliacao-01.html"
  },
  {
    id: 2,
    tipo: "Avaliação Integrativa",
    data: "a definir",
    titulo: "Avaliação presencial com questões objetivas e discursivas.",
    peso: "Valor: 10 pontos",
    descricao: "Conteúdo: os mesmos da avaliação A1.",
    arquivo: "Documento com mais detalhes será disponibilizado em breve" //"avaliacoes/avaliacao-02.html"
  },
  {
    id: 3,
    tipo: "Avaliação A2",
    data: "a definir",
    titulo: "Avaliação remota com questões objetivas.",
    peso: "Valor: 30 pontos",
    descricao: "Conteúdo: todos os assuntos ministrados em aulas da UC até a data da prova",
    arquivo: "Documento com mais detalhes será disponibilizado em breve" //"avaliacoes/avaliacao-03.html"
  },
  {
    id: 4,
    tipo: "PROJETO PRÁTICO FINAL",
    data: "a definir",
    titulo: "Projeto aplicando conceitos aosrdados no semestre.",
    peso: "Valor: 30 pontos",
    descricao: "Trabalho em grupo sobre temas relacionados ao conteúdo da UC com diversas entregas.",
    arquivo: "Documento com mais detalhes será disponibilizado em breve" //"avaliacoes/avaliacao-05.html"
  }
];