// ÚNICO arquivo de metadados do curso. Cada aula lista seus conjuntos de slides (assets/aulaXX-slideYY.js).
window.CURSO = {
  titulo: "Pensamento Computacional e Transformação Digital",
  subtitulo: "Materiais de apoio para aulas do prof. Eduardo Xavier.",
  instituicao: "UNIFACS",
  semestre: "2027/1",
  aulas: [
    {
      id: "01",
      titulo: "Acolhimento e Introdução",
      resumo: "Acolhimento, Instruções Iniciais sobre a UC e o semestre, e Introdução ao Pensamento Computacional.",
      duracao: 150,
      objetivos: [
        "Apresentar a UC e o professor, e esclarecer dúvidas sobre o semestre",
        "Introduzir o conceito de Pensamento Computacional e sua importância"
      ],
      slides: ["aula01-slide01", "aula01-slide02"],
      //cronograma: [
      //  { tipo: "exposicao", titulo: "Acolhimento", deck: "aula01-slide01" },
      //  { tipo: "exposicao", titulo: "Introdução ao Pensamento Computacional", deck: "aula01-slide02" },
      //  { tipo: "pratica", titulo: "Video", atividade: "a1" },
      //  { tipo: "pratica", titulo: "Atividade de teste", atividade: "a2" }
      //],
      //conteudo: [
      //  { titulo: "O que é um algoritmo", texto: ["Um algoritmo é uma sequência finita e ordenada de instruções que resolve um problema. Antes de escrever código, descrevemos a solução em passos claros: o que entra, o que é processado e o que sai."] },
      //  { titulo: "Variáveis e tipos", texto: ["Uma variável é um espaço na memória com nome e tipo. Em Java o tipo é obrigatório e fixo: `int` guarda inteiros, `double` guarda decimais e `String` guarda texto."] }
      //],
      atividades: [
        { id: "a1", titulo: "Vídeo para discussão", 
          descricao: "Introdução ao Pensamento Computacional", url: "https://www.youtube.com/watch?v=pRpjYrdb9UY" },
        { id: "a2", titulo: "Atividade 1: teste de arquivo", 
          url: "atividades/aula01-ativ01.pdf", rotulo: "Baixar PDF" }
      ],
      referencias: ["DEITEL, P.; DEITEL, H. **Java: como programar**. Pearson."]
    },
    {
      id: "02",
      titulo: "Estruturas condicionais",
      resumo: "Tomada de decisão com if, else e operadores lógicos.",
      duracao: 150,
      objetivos: ["Aplicar `if`/`else` para decidir entre caminhos", "Combinar condições com `&&` e `||`"],
      slides: ["aula02-slide01"],
      cronograma: [
        { tipo: "exposicao", titulo: "if e else", deck: "aula02-slide01" },
        { tipo: "pratica", titulo: "Aprovado ou reprovado?", atividade: "a3" }
      ],
      atividades: [
        { id: "a3", titulo: "Aprovado ou reprovado?", url: "https://example.com/atividades/aula02-a3.html" }
      ]
    }
  ]
};
