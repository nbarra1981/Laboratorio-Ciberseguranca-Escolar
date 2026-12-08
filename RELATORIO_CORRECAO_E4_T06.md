# Relatório de Correção — Estação 4 (E4-T06)

## O que foi feito

1. **Bloqueio de geração e aviso na interface (`src/stations/fortaleza/components/PasswordLabActivity.tsx`):**
   - Adicionou-se a verificação `hasSelectedCharSet` (`includeUpper || includeLower || includeDigits || includeSymbols`) no gerador de palavras-passe aleatórias.
   - Quando as 4 caixas de seleção estão desmarcadas:
     - O botão **«Gerar»** fica desativado (`disabled={!hasSelectedCharSet}`), impedindo a geração mesmo com cliques repetidos;
     - A função `handleGenerateRandomPassword` bloqueia a execução caso nenhum conjunto esteja ativo;
     - É exibida imediatamente uma mensagem de validação acessível (`role="alert"`, associada via `aria-describedby` ao `<fieldset>`): *«Seleciona pelo menos um tipo de caracteres (maiúsculas, minúsculas, algarismos ou símbolos) para gerar uma palavra-passe.»*;
     - A caixa de pré-visualização vazia passa a indicar a necessidade de escolher pelo menos um conjunto de caracteres.

2. **Remoção do fallback silencioso na lógica (`src/stations/fortaleza/logic/fortalezaLogic.ts`):**
   - Em `generateCryptoPassword`, substituiu-se o fallback silencioso por um erro explícito (`throw new Error(...)`) quando `pools.length === 0`.

3. **Testes unitários (`src/stations/fortaleza/logic/fortalezaLogic.test.ts`):**
   - Acrescentou-se uma asserção em `generateCryptoPassword` para validar o lançamento de erro quando todos os conjuntos de caracteres estão desativados.

4. **Preservação das restantes estações:**
   - Nenhuma linha de código foi alterada nas Estações 1, 2 e 3, nem no painel principal.

---

## Verificação efetuada

- **Testes unitários:** `32/32` testes aprovados (`npx tsx --test`).
- **Compilação e tipagem:** Build de produção e `tsc --noEmit` concluídos sem erros.
- **Teste no navegador:** Validado no *Laboratório de Palavras-passe* da Estação 4 ao desmarcar os 4 conjuntos (botão `Gerar` desativado, aviso visível, `0 px` de overflow em mobile `390×844` e reposição imediata ao voltar a selecionar um conjunto), sem erros na consola.
