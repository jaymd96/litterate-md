window.LITTERATE_SEARCH_DATA = {
  "pages": [
    {
      "title": "example-docs/introduction.md",
      "url": "example-docs/introduction.md.html",
      "content": "\n# Introduction to Litterate-MD\n\nLitterate-MD is a tool for creating beautiful, guided documentation. It combines the principles of literate programming with modern documentation practices.\n\n\n## What is Literate Programming?\n\nLiterate programming, introduced by Donald Knuth, is a methodology that treats programs as literature meant to be read by humans. Instead of writing code for computers with occasional comments for humans, you write for humans with embedded code.\n\n\n## How Litterate-MD Works\n\nThe tool processes markdown files that contain special annotation markers:\n\n- Lines starting with `#>` begin an annotation\n- Lines starting with `#` continue the annotation\n- All other lines are regular documentation\n\n\n## Key Features\n\n### Interactive Search\n\nPress the spacebar anywhere on the site to open a powerful search interface that searches through all content, annotations, and headings.\n\n\n### Keyboard Shortcuts\n\nNavigate the documentation efficiently with keyboard shortcuts:\n\n- **Space**: Open search\n- **?**: Show keyboard shortcuts help\n- **Esc**: Close overlays\n- **\u2191/\u2193**: Navigate search results\n- **Enter**: Go to selected result\n\n\n### Beautiful Design\n\nThe minimalist design is inspired by the original litterate tool, with a clean side-by-side layout that keeps your focus on one thing at a time.\n\n\n## Getting Started\n\nTo use litterate-md on your own documentation:\n\n1. Install the tool with `pixi install`\n2. Create markdown files with `#>` annotations\n3. Run `litterate-md` to generate your site\n4. Open `docs/index.html` in your browser\n\n\n## Philosophy\n\nDocumentation should be a journey, not just a reference. By adding stream-of-consciousness annotations, you can guide readers through complex topics, highlight important connections, and provide the \"why\" behind the \"what\".\n\n\n## Next Steps\n\nTry exploring the search (press Space) or view the keyboard shortcuts (press ?). The documentation you're reading right now was generated with litterate-md!\n",
      "annotations": "<p>Welcome to the first example of litterate-md!<br />\nThis annotation appears on the left side as a stream-of-consciousness guide.</p> <p>Notice how we can add explanatory notes that help guide the reader<br />\nthrough the documentation. These annotations provide context and insight.</p> <p>This concept translates beautifully to documentation.<br />\nInstead of just presenting facts, we can guide the reader's journey.</p> <p>The result is a side-by-side layout where your annotations<br />\nprovide a narrative thread through the documentation.</p> <p>The search is powered by libsearch, providing fast,<br />\nindex-free full-text search with ranking.</p> <p>These shortcuts make exploring documentation fast and intuitive,<br />\nsimilar to modern development tools like IntelliJ IDEA.</p> <p>Notice the subtle use of typography, spacing, and color<br />\nto create a calm, focused reading experience.</p> <p>That's all there is to it! The tool handles the rest,<br />\ngenerating a complete static site with search and navigation.</p> <p>This approach works especially well for:<br />\n- Specifications and RFCs<br />\n- Technical documentation<br />\n- Learning resources<br />\n- Design documents</p> <p>This is just the beginning. Imagine using this for<br />\nAPI documentation, architecture guides, or educational content.<br />\nThe possibilities are endless!</p>",
      "headings": [
        {
          "level": 1,
          "text": "Introduction to Litterate-MD",
          "id": "introduction-to-litterate-md"
        },
        {
          "level": 2,
          "text": "What is Literate Programming?",
          "id": "what-is-literate-programming?"
        },
        {
          "level": 2,
          "text": "How Litterate-MD Works",
          "id": "how-litterate-md-works"
        },
        {
          "level": 2,
          "text": "Key Features",
          "id": "key-features"
        },
        {
          "level": 3,
          "text": "Interactive Search",
          "id": "interactive-search"
        },
        {
          "level": 3,
          "text": "Keyboard Shortcuts",
          "id": "keyboard-shortcuts"
        },
        {
          "level": 3,
          "text": "Beautiful Design",
          "id": "beautiful-design"
        },
        {
          "level": 2,
          "text": "Getting Started",
          "id": "getting-started"
        },
        {
          "level": 2,
          "text": "Philosophy",
          "id": "philosophy"
        },
        {
          "level": 2,
          "text": "Next Steps",
          "id": "next-steps"
        }
      ]
    },
    {
      "title": "example-docs/advanced-features.md",
      "url": "example-docs/advanced-features.md.html",
      "content": "\n# Advanced Features\n\nThis page covers some of the more advanced features and use cases for litterate-md.\n\n## Table of Contents Navigation\n\n\nThe burger menu provides a full-page overlay with:\n- All documentation pages\n- Current page headings\n- Quick navigation\n\nThis makes it easy to jump between different sections and pages without losing your place.\n\n\n## Customization\n\nYou can customize litterate-md through a configuration file:\n\n```python\n# litterate-md.config.py\n\nname = \"My Documentation\"\ndescription = \"A guided tour through our system\"\nfiles = [\"./docs/**/*.md\"]\noutput_directory = \"./site/\"\nbaseURL = \"/my-docs/\"\n```\n\n\n### Available Options\n\n- **name**: Project name shown in the header\n- **description**: Description shown on the index page\n- **files**: Glob patterns for markdown files to process\n- **output_directory**: Where to save generated HTML\n- **baseURL**: Base URL for deployment (important for GitHub Pages)\n- **wrap**: Line wrapping limit (0 = no wrapping)\n- **annotation_start_mark**: Marker to start annotations (default: `#>`)\n- **annotation_continue_mark**: Marker to continue annotations (default: `#`)\n\n\n## Deployment\n\nLitterate-MD generates a static site that can be hosted anywhere:\n\n### GitHub Pages\n\n1. Generate docs to `./docs/` directory\n2. Enable GitHub Pages from the `/docs` folder\n3. Set `baseURL` to your repository name (e.g., `/my-repo/`)\n\n\n### Netlify / Vercel\n\n1. Generate docs to any directory\n2. Deploy the output directory\n3. Set `baseURL = \"/\"` for root deployment\n\n### Local Viewing\n\nFor local development, the default `baseURL = \"./\"` enables viewing the generated site directly by opening `docs/index.html` in your browser.\n\n\n## Best Practices\n\n### Writing Annotations\n\nGood annotations:\n- Provide context and motivation\n- Explain the \"why\" not just the \"what\"\n- Guide the reader through complex topics\n- Highlight connections and implications\n\n\n### Organizing Content\n\nFor larger documentation sites:\n- Use clear, descriptive filenames\n- Group related pages in directories\n- Create a logical reading order\n- Link between pages where appropriate\n\n\n## Technical Details\n\n### Under the Hood\n\nLitterate-MD is built with:\n- **Python 3.11+**: Modern Python for clean, maintainable code\n- **Markdown**: CommonMark-compliant rendering\n- **Jinja2**: Powerful templating engine\n- **Custom libsearch**: Fast, index-free search\n- **Pixi**: Modern Python package management\n\n\n### Performance\n\nThe generated sites are:\n- **Lightweight**: No heavy JavaScript frameworks\n- **Fast**: Static HTML loads instantly\n- **Searchable**: Client-side search with no backend needed\n- **Accessible**: Semantic HTML with keyboard navigation\n\n\n## Examples in the Wild\n\nLitterate-MD is perfect for:\n\n- **Technical specifications**: Guide readers through complex RFCs\n- **API documentation**: Explain design decisions alongside API references\n- **Architecture guides**: Walk through system design with context\n- **Educational content**: Teach concepts with progressive disclosure\n- **Design documents**: Share the thinking behind technical decisions\n\n\n## Contributing\n\nLitterate-MD is open source! Contributions are welcome for:\n- Bug fixes and improvements\n- New features\n- Documentation enhancements\n- Example documentation sites\n- Template themes\n\n\n## Conclusion\n\nLitterate-MD brings the power of literate programming to documentation, creating guided reading experiences that help users understand complex topics more effectively.\n",
      "annotations": "<p>This second page demonstrates how litterate-md handles<br />\nmultiple documentation files and navigation between them.</p> <p>Click the burger menu (\u2630) in the top-left to see a<br />\ntable of contents with all pages in your documentation.</p> <p>The ToC is especially useful for large documentation sites<br />\nwith dozens of pages. It's always just one click away.</p> <p>The configuration system is flexible, supporting both<br />\nPython and JSON config files for maximum convenience.</p> <p>Most users will only need to set name, description, and baseURL.<br />\nThe defaults work well for typical documentation projects.</p> <p>GitHub Pages is the easiest deployment option.<br />\nJust push your docs folder and enable Pages in settings.</p> <p>This is perfect for previewing changes before deployment.<br />\nNo server needed!</p> <p>Think of annotations as your voice speaking to the reader,<br />\nhelping them understand not just what the documentation says,<br />\nbut why it matters and how it fits together.</p> <p>The burger menu shows all pages, but good organization<br />\nhelps readers navigate your content more intuitively.</p> <p>We chose these technologies for their reliability,<br />\nperformance, and developer experience.</p> <p>These performance characteristics make litterate-md ideal<br />\nfor documentation that needs to load quickly and work everywhere.</p> <p>Each of these use cases benefits from the ability to provide<br />\nboth factual documentation and explanatory narrative.</p> <p>We'd love to see what you build with litterate-md!<br />\nShare your documentation sites and help improve the tool.</p> <p>Thank you for exploring litterate-md! We hope it helps you<br />\ncreate documentation that truly serves your readers.<br />\nHappy writing! \u2728</p>",
      "headings": [
        {
          "level": 1,
          "text": "Advanced Features",
          "id": "advanced-features"
        },
        {
          "level": 2,
          "text": "Table of Contents Navigation",
          "id": "table-of-contents-navigation"
        },
        {
          "level": 2,
          "text": "Customization",
          "id": "customization"
        },
        {
          "level": 1,
          "text": "litterate-md.config.py",
          "id": "litterate-md.config.py"
        },
        {
          "level": 3,
          "text": "Available Options",
          "id": "available-options"
        },
        {
          "level": 2,
          "text": "Deployment",
          "id": "deployment"
        },
        {
          "level": 3,
          "text": "GitHub Pages",
          "id": "github-pages"
        },
        {
          "level": 3,
          "text": "Netlify / Vercel",
          "id": "netlify-/-vercel"
        },
        {
          "level": 3,
          "text": "Local Viewing",
          "id": "local-viewing"
        },
        {
          "level": 2,
          "text": "Best Practices",
          "id": "best-practices"
        },
        {
          "level": 3,
          "text": "Writing Annotations",
          "id": "writing-annotations"
        },
        {
          "level": 3,
          "text": "Organizing Content",
          "id": "organizing-content"
        },
        {
          "level": 2,
          "text": "Technical Details",
          "id": "technical-details"
        },
        {
          "level": 3,
          "text": "Under the Hood",
          "id": "under-the-hood"
        },
        {
          "level": 3,
          "text": "Performance",
          "id": "performance"
        },
        {
          "level": 2,
          "text": "Examples in the Wild",
          "id": "examples-in-the-wild"
        },
        {
          "level": 2,
          "text": "Contributing",
          "id": "contributing"
        },
        {
          "level": 2,
          "text": "Conclusion",
          "id": "conclusion"
        }
      ]
    }
  ]
};