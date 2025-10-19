#> Welcome to the first example of litterate-md!
#> This annotation appears on the left side as a stream-of-consciousness guide.

# Introduction to Litterate-MD

Litterate-MD is a tool for creating beautiful, guided documentation. It combines the principles of literate programming with modern documentation practices.

#> Notice how we can add explanatory notes that help guide the reader
#> through the documentation. These annotations provide context and insight.

## What is Literate Programming?

Literate programming, introduced by Donald Knuth, is a methodology that treats programs as literature meant to be read by humans. Instead of writing code for computers with occasional comments for humans, you write for humans with embedded code.

#> This concept translates beautifully to documentation.
#> Instead of just presenting facts, we can guide the reader's journey.

## How Litterate-MD Works

The tool processes markdown files that contain special annotation markers:

- Lines starting with `#>` begin an annotation
- Lines starting with `#` continue the annotation
- All other lines are regular documentation

#> The result is a side-by-side layout where your annotations
#> provide a narrative thread through the documentation.

## Key Features

### Interactive Search

Press the spacebar anywhere on the site to open a powerful search interface that searches through all content, annotations, and headings.

#> The search is powered by libsearch, providing fast,
#> index-free full-text search with ranking.

### Keyboard Shortcuts

Navigate the documentation efficiently with keyboard shortcuts:

- **Space**: Open search
- **?**: Show keyboard shortcuts help
- **Esc**: Close overlays
- **↑/↓**: Navigate search results
- **Enter**: Go to selected result

#> These shortcuts make exploring documentation fast and intuitive,
#> similar to modern development tools like IntelliJ IDEA.

### Beautiful Design

The minimalist design is inspired by the original litterate tool, with a clean side-by-side layout that keeps your focus on one thing at a time.

#> Notice the subtle use of typography, spacing, and color
#> to create a calm, focused reading experience.

## Getting Started

To use litterate-md on your own documentation:

1. Install the tool with `pixi install`
2. Create markdown files with `#>` annotations
3. Run `litterate-md` to generate your site
4. Open `docs/index.html` in your browser

#> That's all there is to it! The tool handles the rest,
#> generating a complete static site with search and navigation.

## Philosophy

Documentation should be a journey, not just a reference. By adding stream-of-consciousness annotations, you can guide readers through complex topics, highlight important connections, and provide the "why" behind the "what".

#> This approach works especially well for:
#> - Specifications and RFCs
#> - Technical documentation
#> - Learning resources
#> - Design documents

## Next Steps

Try exploring the search (press Space) or view the keyboard shortcuts (press ?). The documentation you're reading right now was generated with litterate-md!

#> This is just the beginning. Imagine using this for
#> API documentation, architecture guides, or educational content.
#> The possibilities are endless!
