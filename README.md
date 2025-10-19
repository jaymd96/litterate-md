# Litterate-MD

> Literate programming for documentation and specifications

Transform annotated CommonMark documentation into beautiful, guided static sites with stream-of-consciousness explanations, powerful search, and keyboard-driven navigation.

## Features

- **📝 Side-by-side Layout**: Annotations on the left, documentation on the right
- **🔍 Powerful Search**: Fast, fuzzy search across all content (press Space)
- **⌨️ Keyboard Shortcuts**: Navigate efficiently with keyboard commands
- **🎨 Minimal Design**: Clean, focused aesthetic inspired by litterate
- **📱 Responsive**: Works on all devices
- **🚀 Static Output**: Deploy anywhere, no backend needed

## Quick Start

### Installation

```bash
pixi install
```

### Usage

Generate documentation from annotated markdown files:

```bash
# With config file
litterate-md --config litterate-md.config.py

# With CLI options
litterate-md -n "My Docs" -o ./site/ *.md

# View help
litterate-md --help
```

### Annotation Syntax

In your markdown files, use `#>` to add stream-of-consciousness annotations:

```markdown
#> This annotation provides context and guidance
#> for the reader as they explore the documentation

# Main Documentation

Your regular markdown content goes here.
```

## Example

See the `example-docs/` directory for a complete example.

Generate the example site:

```bash
pixi run docs
```

Then open `docs/index.html` in your browser.

## Configuration

Create a `litterate-md.config.py` file:

```python
name = "My Documentation"
description = "A guided tour through our system"
files = ["./docs/**/*.md"]
output_directory = "./site/"
baseURL = "/my-docs/"
```

## Keyboard Shortcuts

- **Space**: Open search
- **?**: Show keyboard shortcuts
- **Esc**: Close overlays
- **↑/↓**: Navigate search results
- **Enter**: Go to selected result

## Deployment

The generated site is a static HTML site that can be hosted on:

- GitHub Pages
- Netlify
- Vercel
- Any static hosting

## Development

```bash
# Install dependencies
pixi install

# Run tests
pixi run test

# Format code
pixi run fmt

# Lint code
pixi run lint
```

## License

MIT

## Credits

Inspired by [litterate](https://github.com/thesephist/litterate) by Linus Lee.
