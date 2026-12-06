# umljs

`umljs` adds PlantUML and Mermaid like text support to the `grafjs` diagramming framework. It shares grafjs's diagram model, layouts, SVG renderer, viewer, and editor while adding flowchart and sequence diagram support.

## Features

- PlantUML and Mermaid like text parsing for flow and sequence diagrams
- JavaScript object specs for flow and sequence diagrams

## Repository layout

```text
umljs/
  packages/
    core/       UML API and sequence layout helpers
    text/       PlantUML and Mermaid like text parsers and serializers
```

## Quick start

Create a diagram directly from a graph spec, or parse supported text into one:

```js
import { Graf, toSVG } from '@umljs/core';
import { parse } from '@umljs/text';

const graf = new Graf({
  nodes: [
    { id: 'client', label: 'Client' },
    { id: 'server', label: 'Server' },
  ],
  edges: [{ from: 'client', to: 'server', label: 'request' }],
});

const svg = toSVG(graf, { layout: 'layered' });

const result = parse('flowchart LR\n  a[Start] --> b[Finish]');
if (result.errors.length) throw new SyntaxError(result.errors.join('\n'));
const parsed = new Graf(result.spec);
```

`@umljs/core` re-exports the `grafjs` core API and adds `buildSequenceLayoutSpec`. `@umljs/text` exports `parse` and `stringify`:

| Function | Package | Purpose |
| --- | --- | --- |
| `parse(text)` | `@umljs/text` | Parse PlantUML or Mermaid like text into a spec. |
| `stringify(diagram)` | `@umljs/text` | Serialize a diagram to the supported text format. |
| `buildSequenceLayoutSpec(input)` | `@umljs/core` | Add lifelines and message anchors to a sequence spec. |

Sequence diagrams use the same basic `nodes` and `edges` shape as flow diagrams:

```js
import { Graf, buildSequenceLayoutSpec } from '@umljs/core';

const sequence = new Graf(buildSequenceLayoutSpec({
  nodes: [
    { id: 'user', label: 'User' },
    { id: 'service', label: 'Service' },
  ],
  edges: [{ from: 'user', to: 'service', label: 'Request' }],
}));
```

## Supported text

PlantUML like flow syntax:

```text
@startuml
direction LR
rounded start "Start" #ffeeaa
diamond check "OK?" @200,100 130x80 stroke=#cc0000
start --> check : go
check ..> start : retry
@enduml
```

Mermaid like flowcharts:

```text
flowchart LR
  client[Client] -->|request| server[Server]
  server -.->|response| client
  server --> database((Database))
```

To try the browser demos, serve the repository with any static file server, then open:

- [API](api.html) to render JSON specs and PlantUML and Mermaid like text.