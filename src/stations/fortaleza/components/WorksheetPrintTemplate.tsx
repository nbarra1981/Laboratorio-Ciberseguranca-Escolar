import type { GeneratedWorksheet } from '../logic/fortalezaTypes';
import {
  getOptionLetter,
  getWorksheetDifficultyLabel,
  getWorksheetFormatLabel,
} from '../logic/worksheetLogic';

interface WorksheetPrintTemplateProps {
  worksheet: GeneratedWorksheet;
}

/**
 * Modelo dedicado exclusivamente à impressão em papel A4 e exportação para PDF.
 * Oculto no ecrã e ativado apenas em @media print, mantendo correspondência exata
 * com a pré-visualização e com o ficheiro Word (.docx).
 */
export function WorksheetPrintTemplate({ worksheet }: WorksheetPrintTemplateProps) {
  return (
    <div
      data-worksheet-print-template="true"
      aria-hidden="true"
      className="worksheet-print-only"
    >
      {/* Cabeçalho formal da ficha de trabalho */}
      <header className="worksheet-print-header">
        <div className="worksheet-print-header-top">
          <div>
            <p className="worksheet-print-kicker">Laboratório de Cibersegurança Escolar</p>
            <h1 className="worksheet-print-title">Estação 4 — A Fortaleza Digital</h1>
            <p className="worksheet-print-subtitle">
              Ficha de Exercícios · Desafio da Fortaleza
            </p>
          </div>
          <div className="worksheet-print-meta-box">
            <div>
              <strong>Nível:</strong> {worksheet.difficultyLabel}
            </div>
            <div>
              <strong>Questões:</strong> {worksheet.questionCount}
            </div>
          </div>
        </div>

        {/* Bloco de identificação do aluno / formando */}
        <div className="worksheet-print-student-row">
          <div className="worksheet-print-student-name">
            <span className="worksheet-print-field-label">Nome:</span>
            <span className="worksheet-print-field-line" />
          </div>
          <div className="worksheet-print-student-date">
            <span className="worksheet-print-field-label">Data:</span>
            <span className="worksheet-print-date-placeholder">____ / ____ / ________</span>
          </div>
        </div>

        <p className="worksheet-print-instructions">
          <strong>Instruções:</strong> Lê atentamente cada questão, assinala a opção que
          consideras mais segura (☐) e utiliza as linhas abaixo de cada pergunta para
          registares a tua resposta ou uma breve justificação.
        </p>
      </header>

      {/* Lista numerada de questões (cada bloco protegido contra quebra de página) */}
      <ol className="worksheet-print-questions">
        {worksheet.items.map((item) => {
          const q = item.question;
          return (
            <li key={`print-q-${q.id}`} className="worksheet-print-question-item">
              <div className="worksheet-print-question-head">
                <p className="worksheet-print-question-prompt">
                  <span className="worksheet-print-question-num">{item.number}.</span> {q.prompt}
                </p>
                <p className="worksheet-print-question-meta">
                  {getWorksheetFormatLabel(q.format)} · Tema: {q.topic}
                  {worksheet.difficulty === 'misto' &&
                    ` · Nível: ${getWorksheetDifficultyLabel(q.difficulty)}`}
                </p>
              </div>

              <ul className="worksheet-print-options">
                {q.options.map((option, optIdx) => (
                  <li key={`print-${q.id}-opt-${optIdx}`} className="worksheet-print-option">
                    <span className="worksheet-print-checkbox" />
                    <span>
                      <strong>{getOptionLetter(optIdx)})</strong> {option}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="worksheet-print-answer-box">
                <div className="worksheet-print-answer-top">
                  <span>
                    <strong>Resposta:</strong>{' '}
                    <span className="worksheet-print-short-line" />
                  </span>
                  <span>
                    <strong>Nota / Justificação:</strong>
                  </span>
                </div>
                <div className="worksheet-print-writing-line" />
                <div className="worksheet-print-writing-line" />
              </div>
            </li>
          );
        })}
      </ol>

      {/* Página(s) separada(s) para soluções e justificações */}
      {worksheet.includeSolutions && (
        <section className="worksheet-print-solutions-section">
          <header className="worksheet-print-solutions-header">
            <p className="worksheet-print-kicker">
              Laboratório de Cibersegurança Escolar · Estação 4 — A Fortaleza Digital
            </p>
            <h2 className="worksheet-print-solutions-title">Soluções e Justificações</h2>
            <p className="worksheet-print-subtitle">
              Nível: {worksheet.difficultyLabel} · {worksheet.questionCount} questões
            </p>
          </header>

          <ol className="worksheet-print-solutions-list">
            {worksheet.items.map((item) => {
              const q = item.question;
              const correctLetter = getOptionLetter(q.correctIndex);
              const correctText = q.options[q.correctIndex] ?? '';
              return (
                <li key={`print-sol-${q.id}`} className="worksheet-print-solution-item">
                  <p className="worksheet-print-solution-answer">
                    <span className="worksheet-print-question-num">Questão {item.number}:</span>{' '}
                    {correctLetter}) {correctText}
                  </p>
                  <p className="worksheet-print-solution-text">
                    <strong>Justificação:</strong> {q.explanation}
                  </p>
                  <p className="worksheet-print-solution-practice">
                    <strong>Boa prática:</strong> {q.bestPractice}
                  </p>
                </li>
              );
            })}
          </ol>
        </section>
      )}
    </div>
  );
}
