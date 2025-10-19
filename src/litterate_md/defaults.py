"""Default configuration for litterate-md.

This module contains the default configuration if the user doesn't specify
a value for any options.
"""

DEFAULTS = {
    # Project metadata: Name and description shown on the index page
    "name": "Documentation",
    "description": (
        "Literate documentation with stream-of-consciousness guidance. "
        "Replace this by setting the `description` option."
    ),

    # Line wrapping: If 0, long lines will never be wrapped
    "wrap": 0,

    # Base URL: By default, use relative paths for local file viewing.
    # Set to "/" for web root, or "/project-name" for GitHub Pages.
    "baseURL": "./",

    # Verbose output: Control logging verbosity
    "verbose": False,

    # Files to process: Default to all markdown files in the current directory
    "files": [
        "./**/*.md",
    ],

    # Output directory: Default to ./docs/ for GitHub Pages compatibility
    "output_directory": "./docs/",

    # Annotation markers: These identify literate annotations in markdown.
    # By default, use #> to start an annotation, # to continue.
    "annotation_start_mark": "#>",
    "annotation_continue_mark": "#",

    # Syntax highlighting: For markdown documentation, we always use markdown
    "language": "markdown",

    # Index page: Name of the index/landing page
    "index": "index.html",
}
