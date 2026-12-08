# Relatório de Correção — Estação 4 (E4-T02)

## O que foi feito

1. **Validação de entradas só com espaços ou tabulações (`src/stations/fortaleza/logic/fortalezaLogic.ts`):**
   - Atualizou-se a função `analyzeFictionalPassword` para verificar `pw.trim().length === 0` antes de executar a análise de comprimento, padrões ou pontuação.
   - Quando a entrada contém apenas espaços em branco ou tabulações (`length > 0` e `trim().length === 0`), deixa de ser classificada como «Fraca» (`42%`) ou de receber mérito pelo comprimento, passando a devolver:
     - Nível **«Muito fraca»** com barra a **`0%`** e **`0` caracteres** úteis contabilizados;
     - Problema explícito a indicar que a entrada contém apenas espaços em branco ou tabulações e é considerada vazia ou inválida;
     - Sugestão e explicação passo a passo claras sobre a necessidade de introduzir caracteres válidos.
   - Mantiveram-se inalteradas as frases-passe válidas separadas por espaços (ex.: `farol caderno pinheiro bussola`).

2. **Testes unitários (`src/stations/fortaleza/logic/fortalezaLogic.test.ts`):**
   - Adicionou-se cobertura automática para entradas vazias (`""`), espaços (`" "` e `" ".repeat(16)`), tabulações (`"\t".repeat(16)`) e misturas de espaços/quebras de linha (`" \n\t "`), bem como para frases-passe legítimas separadas por espaços.

3. **Preservação das restantes estações:**
   - Nenhuma linha de código foi alterada nas Estações 1, 2 e 3, nem no painel principal.

---

## Verificação efetuada

- **Testes unitários:** `31/31` testes aprovados (`npx tsx --test`).
- **Compilação e tipagem:** Build de produção e `tsc --noEmit` concluídos sem erros.
- **Teste no navegador:** Validado no *Laboratório de Palavras-passe* da Estação 4 com `16` espaços (exibição de **Muito fraca**, `0%`, `Comprimento: 0 caracteres` e aviso de entrada inválida), com frase-passe válida separada por espaços (**Robusta**, `95%`), em desktop (`1440×900`) e mobile (`390×844`, sem deslocação horizontal e com `0` erros na consola).
