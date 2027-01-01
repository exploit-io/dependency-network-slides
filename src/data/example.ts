// Fictional files for the classroom exercise. Study results live separately in results.ts.
export const sample = [
  { file: 'Orders', loc: 80, probability: 0.8, prediction: 2, defects: 3 },
  { file: 'Billing', loc: 20, probability: 0.6, prediction: 1, defects: 0 },
  { file: 'Stock', loc: 60, probability: 0.3, prediction: 1, defects: 1 },
  { file: 'Web', loc: 40, probability: 0.1, prediction: 0, defects: 0 },
];

type File = typeof sample[number];
const sum = (files: File[], value: (f: File) => number) => files.reduce((total, f) => total + value(f), 0);
const lines = (f: File) => f.loc;
const defects = (f: File) => f.defects;
const totalLines = sum(sample, lines);
const totalDefects = sum(sample, defects);
const flagged = sample.filter(f => f.probability >= 0.5);

function curve(score: (f: File) => number) {
  const sorted = [...sample].sort((a, b) => score(b) - score(a));
  const points = [{ x: 0, y: 0 }];
  let area = 0;
  for (const file of sorted) {
    const { x, y } = points[points.length - 1];
    const width = file.loc / totalLines;
    const height = file.defects / totalDefects;
    points.push({ x: x + width, y: y + height });
    area += width * (y + height / 2);
  }
  return { points, area };
}

export const model = curve(f => f.probability / f.loc);
export const optimal = curve(f => f.defects / f.loc);
export const ce = (model.area - 0.5) / (optimal.area - 0.5);
export const effort = sum(flagged, lines) / totalLines;
export const found = sum(flagged, defects) / totalDefects;
export const er = 1 - effort / found;
export const mae = sum(sample, f => Math.abs(f.prediction - f.defects)) / sample.length;
export const rmse = Math.sqrt(sum(sample, f => (f.prediction - f.defects) ** 2) / sample.length);
