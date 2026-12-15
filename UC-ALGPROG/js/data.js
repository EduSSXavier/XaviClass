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
    titulo: "Acolhimento, Instruções Iniciais e Introdução aos Algoritmos",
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
    titulo: "Ammbiente Java , variáveis, tipos, operadores, entrada e saída",
    arquivo: "aulas/aula-02/aula-02.html"
  },
  {
    id: 3,
    numero: "03",
    titulo: "Estruturas condicionais, operadores lógicos e validação",
    arquivo: "aulas/aula-03/aula-03.html"
  },
  {
    id: 4,
    numero: "04",
    titulo: "Estruturas de repetição e padrões de laços",
    arquivo: "aulas/aula-04/aula-04.html"
  },
  {
    id: 5,
    numero: "05",
    titulo: "Laços aninhados e interrupções de laços",
    arquivo: "aulas/aula-05/aula-05.html"
  },
  {
    id: 6,
    numero: "06",
    titulo: "Modularização (funções e procedimentos), parâmetros, retorno e escopo",
    arquivo: "aulas/aula-06/aula-06.html"
  },
  {
    id: 7,
    numero: "07",
    titulo: "Arrays e matrizes:",
    arquivo: "aulas/aula-07/aula-07.html"
  },
  {
    id: 8,
    numero: "08",
    titulo: "Coleções (ArrayList, HashSet, HashMap)",
    arquivo: "aulas/aula-08/aula-08.html"
  },
  {
    id: 9,
    numero: "09",
    titulo: "Integração de controle, métodos e estruturas de dados",
    arquivo: "aulas/aula-09/aula-09.html"
  },
  {
    id: 10,
    numero: "10",
    titulo: "POO – Classes, objetos, atributos, métodos e construtores",
    arquivo: "aulas/aula-10/aula-10.html"
  },
  {
    id: 11,
    numero: "11",
    titulo: "POO – Encapsulamento, controle de acesso, associação e composição",
    arquivo: "aulas/aula-11/aula-11.html"
  },
  {
    id: 12,
    numero: "12",
    titulo: "POO – Herança, sobrescrita e sobrecarga, polimorfismo, abstração e interfaces",
    arquivo: "aulas/aula-12/aula-12.html"
  },
  {
    id: 13,
    numero: "13",
    titulo: "Exceções, modularização e cidadania digital",
    arquivo: "aulas/aula-13/aula-13.html"
  },
  {
    id: 14,
    numero: "14",
    titulo: "Apresentações de Projetos Práticos Finais",
    arquivo: "aulas/aula-14/aula-14.html"
  },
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
    titulo: "Projeto aplicando conceitos ensinados no semestre.",
    peso: "Valor: 30 pontos",
    descricao: "Trabalho em grupo sobre temas relacionados ao conteúdo da UC com diversas entregas.",
    arquivo: "Documento com mais detalhes será disponibilizado em breve" //"avaliacoes/avaliacao-05.html"
  }
];