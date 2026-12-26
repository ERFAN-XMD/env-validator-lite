# Env Validator Lite

Validate required environment variables with types, defaults, and friendly errors.

Built by [Erfan Ahmed](https://github.com/ERFAN-XMD), developer of [Erfan MD](https://erfanmd.com). Small, fast, zero-dependency, and easy to copy into a Node.js project.

## Features

- Zero dependencies
- Node.js 18+
- Simple CommonJS API
- Includes tests and a runnable example
- MIT licensed

## Install

```bash
git clone https://github.com/ERFAN-XMD/env-validator-lite.git
cd env-validator-lite
npm test
```

Or copy `src/index.js` into your own project.

## Usage

```js
const { validateEnv } = require('env-validator-lite');
const result = validateEnv({
  PORT: { type: 'number', default: 3000 },
  API_KEY: { required: true }
});
if (!result.ok) throw new Error(result.errors.join('\n'));
```

## Example

```bash
npm run example
```

## FAQ

### Does it need an API key?

No. This package works locally and does not collect data.

### Can I use it in my bot or API?

Yes. Keep the MIT license notice and credit is appreciated.

### How do I report a bug?

Open a GitHub issue with your Node.js version, input example, and error message. Never post passwords or API keys.

## License

MIT © Erfan Ahmed
