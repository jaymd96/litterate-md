#> This second page demonstrates how litterate-md handles
#> multiple documentation files and navigation between them.

# Advanced Features

This page covers some of the more advanced features and use cases for litterate-md.

## Table of Contents Navigation

#> Click the burger menu (☰) in the top-left to see a
#> table of contents with all pages in your documentation.

The burger menu provides a full-page overlay with:
- All documentation pages
- Current page headings
- Quick navigation

This makes it easy to jump between different sections and pages without losing your place.

#> The ToC is especially useful for large documentation sites
#> with dozens of pages. It's always just one click away.

## Customization

You can customize litterate-md through a configuration file:

```python
# litterate-md.config.py

name = "My Documentation"
description = "A guided tour through our system"
files = ["./docs/**/*.md"]
output_directory = "./site/"
baseURL = "/my-docs/"
```

#> The configuration system is flexible, supporting both
#> Python and JSON config files for maximum convenience.

### Available Options

- **name**: Project name shown in the header
- **description**: Description shown on the index page
- **files**: Glob patterns for markdown files to process
- **output_directory**: Where to save generated HTML
- **baseURL**: Base URL for deployment (important for GitHub Pages)
- **wrap**: Line wrapping limit (0 = no wrapping)
- **annotation_start_mark**: Marker to start annotations (default: `#>`)
- **annotation_continue_mark**: Marker to continue annotations (default: `#`)

#> Most users will only need to set name, description, and baseURL.
#> The defaults work well for typical documentation projects.

## Deployment

Litterate-MD generates a static site that can be hosted anywhere:

### GitHub Pages

1. Generate docs to `./docs/` directory
2. Enable GitHub Pages from the `/docs` folder
3. Set `baseURL` to your repository name (e.g., `/my-repo/`)

#> GitHub Pages is the easiest deployment option.
#> Just push your docs folder and enable Pages in settings.

### Netlify / Vercel

1. Generate docs to any directory
2. Deploy the output directory
3. Set `baseURL = "/"` for root deployment

### Local Viewing

For local development, the default `baseURL = "./"` enables viewing the generated site directly by opening `docs/index.html` in your browser.

#> This is perfect for previewing changes before deployment.
#> No server needed!

## Best Practices

### Writing Annotations

Good annotations:
- Provide context and motivation
- Explain the "why" not just the "what"
- Guide the reader through complex topics
- Highlight connections and implications

#> Think of annotations as your voice speaking to the reader,
#> helping them understand not just what the documentation says,
#> but why it matters and how it fits together.

### Organizing Content

For larger documentation sites:
- Use clear, descriptive filenames
- Group related pages in directories
- Create a logical reading order
- Link between pages where appropriate

#> The burger menu shows all pages, but good organization
#> helps readers navigate your content more intuitively.

## Technical Details

### Under the Hood

Litterate-MD is built with:
- **Python 3.11+**: Modern Python for clean, maintainable code
- **Markdown**: CommonMark-compliant rendering
- **Jinja2**: Powerful templating engine
- **Custom libsearch**: Fast, index-free search
- **Pixi**: Modern Python package management

#> We chose these technologies for their reliability,
#> performance, and developer experience.

### Performance

The generated sites are:
- **Lightweight**: No heavy JavaScript frameworks
- **Fast**: Static HTML loads instantly
- **Searchable**: Client-side search with no backend needed
- **Accessible**: Semantic HTML with keyboard navigation

#> These performance characteristics make litterate-md ideal
#> for documentation that needs to load quickly and work everywhere.

## Examples in the Wild

Litterate-MD is perfect for:

- **Technical specifications**: Guide readers through complex RFCs
- **API documentation**: Explain design decisions alongside API references
- **Architecture guides**: Walk through system design with context
- **Educational content**: Teach concepts with progressive disclosure
- **Design documents**: Share the thinking behind technical decisions

#> Each of these use cases benefits from the ability to provide
#> both factual documentation and explanatory narrative.

## Contributing

Litterate-MD is open source! Contributions are welcome for:
- Bug fixes and improvements
- New features
- Documentation enhancements
- Example documentation sites
- Template themes

#> We'd love to see what you build with litterate-md!
#> Share your documentation sites and help improve the tool.

## Conclusion

Litterate-MD brings the power of literate programming to documentation, creating guided reading experiences that help users understand complex topics more effectively.

#> Thank you for exploring litterate-md! We hope it helps you
#> create documentation that truly serves your readers.
#> Happy writing! ✨
