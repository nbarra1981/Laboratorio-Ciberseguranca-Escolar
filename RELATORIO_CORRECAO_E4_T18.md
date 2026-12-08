# Relatório de Correção — E4-T18 (Impressão e Exportação para PDF)

## Problema identificado
1. A impressão direta da página Web produzia uma paginação inadequada para uso em sala de aula em papel, sem modelo dedicado de folha A4, com interferência de contentores flexíveis, tema escuro e elementos de navegação.
2. Em ambientes embebidos com *iframe sandbox* (sem permissão `allow-modals`), a chamada `window.print()` é bloqueada silenciosamente pelo navegador, fazendo com que o botão **Imprimir / Guardar em PDF** não produzisse qualquer resposta.

## Alterações implementadas (exclusivas da Estação 4)
1. **Modelo dedicado de impressão A4 (`src/stations/fortaleza/components/WorksheetPrintTemplate.tsx` e `src/index.css`)**:
   - Criado um componente exclusivo para impressão (`.worksheet-print-only`), oculto no ecrã e ativado apenas em `@media print` com `@page worksheet-a4` (A4 vertical, margens `18mm 15mm`, cabeçalhos e numeração `Página X de Y`).
   - Inclui cabeçalho formal (*Laboratório de Cibersegurança Escolar · Estação 4 — A Fortaleza Digital*), campos `Nome:` e `Data:`, instruções, questões numeradas com caixas de seleção (`☐`), espaços e linhas pautadas para resposta, proteção contra quebras de página por questão (`break-inside: avoid`), exclusão de toda a navegação/interface Web e secção *Soluções e Justificações* em páginas separadas (`break-before: page`).

2. **Mecanismo de recurso automático para PDF A4 (`src/stations/fortaleza/logic/worksheetPdf.ts`, `src/stations/fortaleza/logic/worksheetPdfFonts.ts`, `src/stations/fortaleza/components/WorksheetBuilderView.tsx`)**:
   - Mantida uma barra de ações limpa apenas com **Gerar nova ficha**, **Descarregar Word (.docx)** e **Imprimir / Guardar em PDF**.
   - O botão **Imprimir / Guardar em PDF** verifica através do evento `beforeprint` se a janela de impressão do navegador abriu; caso esteja bloqueada pelo ambiente embebido (*iframe*), gera e descarrega automaticamente o ficheiro PDF A4 (com tipos de letra UTF-8 *Liberation Sans* incorporados, cabeçalho formal, caixas `☐`, linhas de resposta, soluções em páginas separadas e rodapé `Página X de Y`) e informa o utilizador.
   - Nenhuma outra estação (Estações 1, 2 e 3) foi alterada.

## Verificação efetuada
- **Testes unitários (`npx tsx --test`)**: 33/33 testes aprovados (incluindo validação estrutural do PDF A4 gerado e separação das páginas de soluções).
- **Compilação e verificação de tipos (`npm run build` / `tsc --noEmit`)**: concluídas sem erros.
- **Validação em navegador (Chromium + PDF A4 + inspeção visual)**:
  - Confirmado que **Imprimir / Guardar em PDF** aciona o diálogo de impressão com o modelo A4 dedicado em separador autónomo e descarrega automaticamente o PDF A4 com aviso claro quando executado dentro de um *iframe sandbox* sem `allow-modals`.
