registrarSlides({
  id: "aula01-slide02",
  titulo: "Variáveis e entrada/saída",
  slides: [
    { tipo: "capa", rotulo: "Aula 01", 
      titulo: "Variáveis e entrada/saída" },
    { tipo: "tabela", titulo: "Tipos básicos", 
      colunas: ["Tipo", "Guarda", "Exemplo"], 
      linhas: [
        ["`int`", "inteiros", "`42`"], 
        ["`double`", "decimais", "`3.14`"], 
        ["`boolean`", "verdadeiro/falso", "`true`"], 
        ["`String`", "texto", "`\"Java\"`"]] 
      },
    { tipo: "codigo", titulo: "Lendo do teclado", 
      codigo: "Scanner in = new Scanner(System.in);\nSystem.out.print(\"Idade: \");\nint idade = in.nextInt();\nSystem.out.println(\"Você tem \" + idade + \" anos\");", saida: "Idade: 20\nVocê tem 20 anos" },
    { tipo: "duas-colunas", titulo: "print × println", 
      esquerda: { titulo: "print", 
                  texto: "Escreve e **mantém** o cursor na mesma linha." }, 
      direita: { titulo: "println", 
                  texto: "Escreve e **pula** para a próxima linha." } 
      },
    { tipo: "resumo", titulo: "Resumo", 
      itens: ["Toda variável tem tipo e nome", 
        "`Scanner` lê dados do teclado", 
        "`print` não quebra linha; `println` quebra"] 
      }
  ]
});
