# Relatório de Correção — Estação 4 (E4-T07)

## O que foi feito

1. **Validação de parâmetros numéricos na camada lógica (`src/stations/fortaleza/logic/fortalezaLogic.ts`):**
   - Em `generateCryptoPassword`, adicionou-se a verificação `Number.isFinite(options.length)` antes de calcular `safeLength`. Caso receba `NaN` ou um valor não finito (`Infinity` / `-Infinity`), a função lança um erro explícito (`Error('O comprimento da palavra-passe deve ser um número válido.')`) em vez de devolver silenciosamente uma string vazia (`""`).
   - Em `generateCryptoPassphrase`, adicionou-se a verificação `Number.isFinite(options.wordCount)` antes de calcular `safeWords`. Caso receba `NaN` ou um valor não finito, a função lança um erro explícito (`Error('O número de palavras da frase-passe deve ser um número válido.')`) em vez de devolver `""`.
   - Os valores finitos fora do intervalo continuam a ser normalizados dentro dos limites definidos (`8–32` caracteres e `3–7` palavras).

2. **Testes unitários (`src/stations/fortaleza/logic/fortalezaLogic.test.ts`):**
   - Adicionaram-se asserções em ambas as funções para confirmar o lançamento de erro explícito perante `Number.NaN`, `Number.POSITIVE_INFINITY` e `Number.NEGATIVE_INFINITY`.

3. **Preservação das restantes estações:**
   - Nenhuma linha de código foi alterada nas Estações 1, 2 e 3, nem no painel principal.

---

## Verificação efetuada

- **Testes unitários:** `32/32` testes aprovados (`npx tsx --test`).
- **Compilação e tipagem:** Build de produção (`compile_applet`) e `tsc --noEmit` (`lint_applet`) concluídos sem erros.
