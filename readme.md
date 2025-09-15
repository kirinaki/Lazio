# Lazio

Lazio is a TypeScript library for dynamic file importing. It is designed to simplify and optimize the process of loading
files at runtime, supporting various use cases in modern web and server-side applications.

## Features

- Dynamic file importing
- TypeScript support

## Installation

```bash
npm install lazio
```

## Examples

### Page Route Matching

```typescript
import {page} from 'lazio';

// Run callback if current path matches '/dashboard' or '/user/:id'
page(['/dashboard', '/user/:id'], () => {
    console.log('Route matched!');
});
```

### Element Visibility Observer

```typescript
import {visible} from 'lazio';

// Run callback when #myElement becomes visible
const el = document.getElementById('myElement');
visible(el, () => {
    console.log('#myElement is visible!');
});

// Observe multiple elements
const els = [document.getElementById('a'), document.getElementById('b')];
visible(els, () => {
    console.log('At least one element is visible!');
});
```

## Testing

To run the tests:

```bash
npm test
```

To view coverage:

```bash
npm run coverage
```

## License

See [LICENSE](./LICENSE) for details.
