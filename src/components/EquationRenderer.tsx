import katex from 'katex';
import 'katex/dist/katex.min.css';

export function EquationRenderer({ latex, display = false }: { latex: string; display?: boolean }) {
  const markup = katex.renderToString(latex, { displayMode: display, throwOnError: false, trust: false, strict: 'ignore' });
  return <span className={display ? 'equation-renderer equation-block' : 'equation-renderer'} aria-label={`Equation: ${latex}`} dangerouslySetInnerHTML={{ __html: markup }} />;
}
