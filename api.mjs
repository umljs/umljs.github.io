import { readFileSync, writeFileSync } from 'node:fs';
import { Graf, buildSequenceLayoutSpec, toSVG } from './assets/uml.core.js';
import { parseText } from './assets/uml.text.js';

const samples = {
  mermaid: {
    'flow-simple': './samples/flow-simple.mmd',
    'flow-complex': './samples/flow-complex.mmd',
    sequence: './samples/sequence.mmd',
  },
  puml: {
    'flow-simple': './samples/flow-simple.puml',
    'flow-complex': './samples/flow-complex.puml',
    sequence: './samples/sequence.puml',
  },
  wsd: {
    sequence: './samples/sequence.wsd',
  },
  spec: {
    sequence: './samples/sequence.json',
  },
};

for (const [format, grafs] of Object.entries(samples)) {
  for (const [sample, path] of Object.entries(grafs)) {
    const content = readFileSync(new URL(path, import.meta.url), 'utf8');
    const input = format === 'spec' ? JSON.parse(content) : content;
    let graf;
    if (format === 'spec') {
      graf = new Graf(buildSequenceLayoutSpec(input));
    } else {
      const result = parseText(input, format);
      if (result.errors.length) throw new SyntaxError(result.errors.join('\n'));
      graf = new Graf(result.spec);
    }
    const output = `./${sample}-${format}.svg`;
    writeFileSync(new URL(output, import.meta.url), toSVG(graf, { layout: 'layered', background: '#fff' }));
    console.log(`wrote examples/${output.slice(2)}`);
  }
}
