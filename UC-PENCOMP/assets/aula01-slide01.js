registrarSlides({
  id: "aula01-slide01",
  titulo: "Acolhimento",
  slides: [
    { tipo: "capa", rotulo: "Aula 01", titulo: "Acolhimento", 
      subtitulo: "Conhecendo a UC e o Professor" },
    { tipo: "topicos", titulo: "Por que estudar lógica?", 
      itens: [
        "Computadores executam **exatamente** o que mandamos", 
        "Um bom algoritmo vale em qualquer linguagem", 
        { texto: "Programar é traduzir uma solução em instruções", 
          itens: ["Primeiro a ideia", "Depois o código"] }] 
      },
    { tipo: "destaque", rotulo: "Definição", 
      texto: "**Algoritmo** é uma sequência finita e ordenada de passos que resolve um problema." },
    { tipo: "passos", titulo: "Entrada → Processamento → Saída", 
      passos: [
        { titulo: "Entrada", texto: "dados que o programa recebe" }, 
        { titulo: "Processamento", texto: "cálculos e decisões" }, 
        { titulo: "Saída", texto: "resultado mostrado ao usuário" }]
      },
    { tipo: "imagem", titulo: "O ciclo de um programa", 
      src: "img/ciclo-eps.svg", alt: "Entrada, processamento e saída", 
      legenda: "Imagens ficam na pasta `img/`." },
    { tipo: "codigo", titulo: "O menor programa Java", 
      codigo: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Olá, mundo!\");\n    }\n}", 
      saida: "Olá, mundo!", legenda: "`main` é o ponto de partida da execução." },
    { tipo: "pergunta", titulo: "Pense um pouco", 
      pergunta: "Quais são as entradas e a saída de um algoritmo que calcula a média de duas notas?", 
      resposta: { itens: ["Entradas: `nota1` e `nota2`", 
        "Saída: `media`"] } 
      },
    { tipo: "resumo", titulo: "Resumo", 
      itens: ["Algoritmo = passos finitos e ordenados", 
        "Todo programa tem entrada, processamento e saída", 
        "Java começa a execução em `main`"] 
      }
  ]
});
