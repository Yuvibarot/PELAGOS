import ocean from '../assets/expeditions/sheetA.webp';
import science from '../assets/expeditions/sheetB.webp';

/** A decorative 16:9 plate. Subject names and IDs always live in the adjacent text. */
export function FieldArt({ id }: { id: string }) {
  const number = Number(id.slice(1, 3)) - 1;
  const index = number % 12;
  return <span className="field-art" aria-hidden="true">
    <span style={{
      backgroundImage: 'url(' + (number < 12 ? ocean : science) + ')',
      backgroundPosition: (index % 3) * 50 + '% ' + Math.floor(index / 3) * 100 / 3 + '%',
    }} />
  </span>;
}
