"""Generator Module for litterate-md.

This module contains the core logic for generating literate documentation pages
from annotated markdown files.
"""

import html
import json
from pathlib import Path
from typing import Any

import markdown
from jinja2 import Template

# Load templates at module import time for performance
TEMPLATE_DIR = Path(__file__).parent / "templates"
STATIC_DIR = Path(__file__).parent.parent.parent / "static"

INDEX_TEMPLATE = Template((TEMPLATE_DIR / "index.html").read_text())
PAGE_TEMPLATE = Template((TEMPLATE_DIR / "page.html").read_text())
STYLES_CSS = (TEMPLATE_DIR / "main.css").read_text()
SEARCH_JS = (TEMPLATE_DIR / "search.js").read_text()
LIBSEARCH_JS = (STATIC_DIR / "libsearch.js").read_text()


def encode_html(text: str) -> str:
    """Escape HTML characters for safe display."""
    return html.escape(text)


def wrap_line(line: str, limit: int) -> str:
    """Wrap a line of text into multiple lines with the given character limit."""
    result = []
    for i in range(0, len(line), limit):
        result.append(line[i:i + limit])
    return "\n".join(result)


def get_output_path_for_source_path(source_path: Path, config: dict[str, Any]) -> Path:
    """Map a source file path to its output HTML path."""
    output_dir = Path(config["output_directory"])
    return output_dir / f"{source_path}.html"


def extract_headings(markdown_text: str) -> list[tuple[int, str, str]]:
    """Extract headings from markdown text.

    Returns list of (level, text, anchor_id) tuples.
    """
    headings = []
    for line in markdown_text.split('\n'):
        stripped = line.strip()
        if stripped.startswith('#'):
            # Count heading level
            level = 0
            for char in stripped:
                if char == '#':
                    level += 1
                else:
                    break

            # Extract heading text
            heading_text = stripped[level:].strip()

            # Create anchor ID (simple version - lowercase, replace spaces with hyphens)
            anchor_id = heading_text.lower().replace(' ', '-').replace('[', '').replace(']', '').replace('(', '').replace(')', '')

            headings.append((level, heading_text, anchor_id))

    return headings


def lines_to_line_pairs(
    lines: list[str], config: dict[str, Any]
) -> tuple[list[tuple[str, str, int]], str]:
    """Parse markdown lines into annotation-documentation pairs.

    Returns:
        - List of (annotation_html, doc_html, line_number) tuples
        - Full documentation text (for search indexing)
    """
    line_pairs = []
    annotation_buffer = ""
    doc_buffer = []
    in_annotation = False

    annotation_start = config["annotation_start_mark"]
    annotation_continue = config["annotation_continue_mark"]
    wrap_limit = config["wrap"]

    full_doc_text = []  # Collect all documentation text for search

    def process_text(text: str) -> str:
        """Process text with optional wrapping."""
        if wrap_limit != 0:
            return wrap_line(text, wrap_limit)
        return text

    def push_pair(doc_line: str, line_number: int) -> None:
        """Add a new annotation-documentation pair."""
        nonlocal annotation_buffer

        if annotation_buffer or doc_line:
            # Render annotation as markdown if present
            annotation_html = markdown.markdown(
                annotation_buffer,
                extensions=['fenced_code', 'tables', 'nl2br']
            ) if annotation_buffer else ""

            # Render documentation as markdown
            doc_html = markdown.markdown(
                doc_line,
                extensions=['fenced_code', 'tables', 'nl2br']
            ) if doc_line else ""

            # Add spacing between blocks for readability
            if line_pairs and line_pairs[-1][0]:
                line_pairs.append(("", "", 0))

            line_pairs.append((annotation_html, doc_html, line_number))

            # Collect doc text for search
            if doc_line:
                full_doc_text.append(doc_line)

        annotation_buffer = ""

    def add_to_annotation(line: str) -> None:
        """Add a line to the current annotation buffer."""
        nonlocal annotation_buffer

        if line.strip().startswith(annotation_start):
            text = line.replace(annotation_start, "", 1).strip()
            annotation_buffer = text if not annotation_buffer else annotation_buffer + "\n" + text
        else:
            text = line.replace(annotation_continue, "", 1).strip()
            annotation_buffer = text if not annotation_buffer else annotation_buffer + "\n" + text

    # Main parsing loop
    current_doc_block = []
    current_block_start_line = 1

    for idx, line in enumerate(lines):
        stripped = line.strip()
        line_num = idx + 1

        if stripped.startswith(annotation_start):
            # Start of annotation - flush any pending doc block
            if current_doc_block:
                push_pair("\n".join(current_doc_block), current_block_start_line)
                current_doc_block = []

            in_annotation = True
            add_to_annotation(line)

        elif stripped.startswith(annotation_continue) and in_annotation:
            # Continuation of annotation
            add_to_annotation(line)

        else:
            # Documentation line
            if in_annotation:
                # End of annotation block, start collecting doc
                in_annotation = False
                current_block_start_line = line_num

            current_doc_block.append(line)

    # Flush any remaining doc block
    if current_doc_block:
        push_pair("\n".join(current_doc_block), current_block_start_line)

    return line_pairs, "\n".join(full_doc_text)


def create_and_save_page(source_path: Path, config: dict[str, Any], all_pages: list[dict]) -> dict:
    """Process and save a single markdown file as an HTML page.

    Returns page metadata for search indexing.
    """
    content = source_path.read_text(encoding="utf-8")

    line_pairs, doc_text = lines_to_line_pairs(content.split("\n"), config)

    # Extract headings for ToC
    headings = extract_headings(doc_text)

    # Generate HTML for each line pair
    lines_html = []
    for annotation, doc, line_number in line_pairs:
        if annotation or doc:
            lines_html.append(
                f'<div class="line">'
                f'<div class="annotation">{annotation}</div>'
                f'<div class="documentation">{doc}</div>'
                f'</div>'
            )

    # Calculate relative paths
    output_dir = Path(config["output_directory"])
    output_path = get_output_path_for_source_path(source_path, config)
    base_url = config["baseURL"]

    if base_url == "./":
        depth = len(output_path.relative_to(output_dir).parts) - 1
        base_link = "../" * depth if depth > 0 else "./"
        css_link = base_link + "main.css"
        js_link = base_link + "search.js"
        search_data_link = base_link + "search-data.js"
        index_link = base_link + "index.html"
    else:
        base_link = base_url
        css_link = f"{base_url}main.css"
        js_link = f"{base_url}search.js"
        search_data_link = f"{base_url}search-data.js"
        index_link = f"{base_url}index.html"

    # Render page
    page_html = PAGE_TEMPLATE.render(
        title=str(source_path),
        project_name=config["name"],
        lines="\n".join(lines_html),
        baseURL=base_link,
        cssURL=css_link,
        jsURL=js_link,
        searchDataURL=search_data_link,
        indexURL=index_link,
        headings=headings,
        all_pages=all_pages,
    )

    # Save output
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(page_html, encoding="utf-8")

    # Return metadata for search
    relative_url = str(output_path.relative_to(output_dir))
    return {
        "title": str(source_path),
        "url": relative_url if base_url == "./" else f"{base_url}{relative_url}",
        "content": doc_text,
        "annotations": " ".join([pair[0] for pair in line_pairs if pair[0]]),
        "headings": [{"level": level, "text": text, "id": anchor_id} for level, text, anchor_id in headings],
    }


def populate_index_page(source_files: list[Path], config: dict[str, Any], all_pages: list[dict]) -> str:
    """Generate the index.html landing page with table of contents."""
    output_dir = Path(config["output_directory"])
    base_url = config["baseURL"]

    # Generate links for each source file
    files_html = []
    for source_path in source_files:
        output_path = get_output_path_for_source_path(source_path, config)
        relative_path = output_path.relative_to(output_dir)

        if base_url == "./":
            link = str(relative_path)
        else:
            link = f"{base_url}{relative_path}"

        files_html.append(
            f'<li class="toc-item"><a href="{link}">{source_path}</a></li>'
        )

    # CSS and JS links
    css_base = "" if base_url == "./" else base_url

    return INDEX_TEMPLATE.render(
        title=config["name"],
        description=markdown.markdown(
            config["description"],
            extensions=['fenced_code', 'tables', 'nl2br']
        ),
        sourcesList="\n".join(files_html),
        baseURL=css_base,
        all_pages=all_pages,
    )


def generate_search_data(pages_metadata: list[dict], config: dict[str, Any]) -> str:
    """Generate JavaScript file with search data for libsearch."""
    search_data = {
        "pages": pages_metadata
    }

    # Create a JavaScript file that defines the search data
    js_content = f"window.LITTERATE_SEARCH_DATA = {json.dumps(search_data, indent=2)};"

    return js_content


def generate_litterate_pages(source_files: list[Path], config: dict[str, Any]) -> None:
    """Main entry point: generate literate documentation for all files."""
    output_directory = Path(config["output_directory"])
    output_directory.mkdir(parents=True, exist_ok=True)

    # First pass: collect all page metadata for ToC
    all_pages = []
    for source_file in source_files:
        output_path = get_output_path_for_source_path(source_file, config)
        relative_path = output_path.relative_to(output_directory)
        base_url = config["baseURL"]

        if base_url == "./":
            url = str(relative_path)
        else:
            url = f"{base_url}{relative_path}"

        all_pages.append({
            "title": str(source_file),
            "url": url,
        })

    # Second pass: generate pages with full metadata
    pages_metadata = []
    for source_file in source_files:
        page_meta = create_and_save_page(source_file, config, all_pages)
        pages_metadata.append(page_meta)
        print(f"Generated {source_file}")

    # Generate index page
    index_html = populate_index_page(source_files, config, all_pages)
    (output_directory / "index.html").write_text(index_html, encoding="utf-8")

    # Write CSS
    (output_directory / "main.css").write_text(STYLES_CSS, encoding="utf-8")

    # Write JavaScript files
    (output_directory / "search.js").write_text(SEARCH_JS, encoding="utf-8")
    (output_directory / "libsearch.js").write_text(LIBSEARCH_JS, encoding="utf-8")

    # Generate and write search data
    search_data_js = generate_search_data(pages_metadata, config)
    (output_directory / "search-data.js").write_text(search_data_js, encoding="utf-8")

    print(f"\nGenerated {len(source_files)} pages in {output_directory}")
