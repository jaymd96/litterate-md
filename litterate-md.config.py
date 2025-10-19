# Litterate-MD Configuration
# Example configuration for generating documentation

name = "Litterate-MD"
description = """
**Literate programming for documentation and specifications.**

Transform annotated CommonMark into beautiful, guided documentation
with search, keyboard shortcuts, and a clean side-by-side layout.
"""

files = [
    "./example-docs/**/*.md",
]

output_directory = "./docs/"

# Use relative paths for local viewing
# Change to "/" for web root or "/litterate-md/" for GitHub Pages
baseURL = "./"

# Optional: wrap long lines (0 = no wrapping)
wrap = 0

# Annotation markers (defaults shown)
annotation_start_mark = "#>"
annotation_continue_mark = "#"

verbose = True
