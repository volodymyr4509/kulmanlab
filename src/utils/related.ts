// Which posts carry a reader on from where they are, most useful first.
const relatedToPost: Record<string, string[]> = {
  'open-dxf-file-without-autocad': ['dxf-wrong-size-units-scale', 'convert-dxf-to-pdf', 'dxf-vs-dwg'],
  'best-cad-tools-2026': ['open-dxf-file-without-autocad', 'dxf-vs-dwg', 'share-cad-drawing-without-cad'],
  'convert-dxf-to-pdf': ['dxf-wrong-size-units-scale', 'share-cad-drawing-without-cad', 'open-dxf-file-without-autocad'],
  'draw-hexagon-bolt-circle-cad': ['prepare-dxf-for-laser-cutting', 'convert-dxf-to-pdf', 'best-cad-tools-2026'],
  'dxf-vs-dwg': ['open-dxf-file-without-autocad', 'best-cad-tools-2026', 'dxf-wrong-size-units-scale'],
  'dxf-wrong-size-units-scale': ['prepare-dxf-for-laser-cutting', 'convert-dxf-to-pdf', 'open-dxf-file-without-autocad'],
  'prepare-dxf-for-laser-cutting': ['dxf-wrong-size-units-scale', 'draw-hexagon-bolt-circle-cad', 'dxf-vs-dwg'],
  'share-cad-drawing-without-cad': ['convert-dxf-to-pdf', 'open-dxf-file-without-autocad', 'dxf-wrong-size-units-scale'],
};

// Docs pages each post helps with; pages no post covers show no block.
const docsForPost: Record<string, string[]> = {
  'open-dxf-file-without-autocad': ['', 'commands/import', 'commands/file-manager', 'commands/new-file', 'commands/layer-manager'],
  'best-cad-tools-2026': ['', 'commands/new-file'],
  'convert-dxf-to-pdf': ['commands/print-manager', 'commands/page-manager', 'commands/viewport-rectangle', 'commands/viewport-copy', 'commands/export-manager'],
  'share-cad-drawing-without-cad': ['', 'commands/share', 'commands/export-manager', 'commands/print-manager', 'commands/file-manager'],
  'dxf-wrong-size-units-scale': ['commands/scale', 'commands/import', 'commands/export-manager', 'commands/distance', 'commands/measure', 'commands/options'],
  'prepare-dxf-for-laser-cutting': [
    'commands/polyline', 'commands/offset', 'commands/trim', 'commands/extend', 'commands/fillet', 'commands/chamfer',
    'commands/explode', 'commands/spline-cv', 'commands/spline-fit', 'commands/arc', 'commands/layer-manager',
  ],
  'draw-hexagon-bolt-circle-cad': [
    'commands/polygon', 'commands/circle', 'commands/array-polar', 'commands/array-grid', 'commands/dim-radius',
    'commands/dim-diameter', 'commands/object-snap-settings', 'interface/vector-pins',
  ],
  'dxf-vs-dwg': ['commands/import', 'commands/export-manager'],
};

export function postsForPost(slug: string): string[] {
  return relatedToPost[slug] ?? [];
}

export function postsForDocs(page: string): string[] {
  return Object.keys(docsForPost).filter(slug => docsForPost[slug].includes(page)).slice(0, 3);
}
