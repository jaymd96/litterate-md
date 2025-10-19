/**
 * Litterate-MD Interactive Features
 * Handles search, keyboard shortcuts, and overlay management
 */

(function() {
    'use strict';

    // ===== STATE =====
    let searchData = null;
    let searchResults = [];
    let selectedResultIndex = -1;

    // ===== DOM ELEMENTS =====
    const elements = {
        // Overlays
        tocOverlay: document.getElementById('tocOverlay'),
        searchOverlay: document.getElementById('searchOverlay'),
        helpOverlay: document.getElementById('helpOverlay'),

        // Buttons
        burgerMenu: document.getElementById('burgerMenu'),
        searchBtn: document.getElementById('searchBtn'),
        helpBtn: document.getElementById('helpBtn'),
        closeToc: document.getElementById('closeToc'),
        closeSearch: document.getElementById('closeSearch'),
        closeHelp: document.getElementById('closeHelp'),

        // Search elements
        searchInput: document.getElementById('searchInput'),
        searchResults: document.getElementById('searchResults'),
    };

    // ===== UTILITY FUNCTIONS =====

    function closeAllOverlays() {
        Object.values(elements).forEach(el => {
            if (el && el.classList && el.classList.contains('overlay')) {
                el.classList.remove('active');
            }
        });
    }

    function openOverlay(overlay) {
        if (!overlay) return;
        closeAllOverlays();
        overlay.classList.add('active');

        // Focus search input if opening search overlay
        if (overlay === elements.searchOverlay && elements.searchInput) {
            setTimeout(() => elements.searchInput.focus(), 100);
        }
    }

    function closeOverlay(overlay) {
        if (!overlay) return;
        overlay.classList.remove('active');
    }

    // ===== SEARCH FUNCTIONALITY =====

    function highlightText(text, query) {
        if (!query) return text;

        const tokens = query.trim().split(/\s+/);
        let highlighted = text;

        tokens.forEach(token => {
            const regex = new RegExp(`(${escapeRegex(token)})`, 'gi');
            highlighted = highlighted.replace(regex, '<mark>$1</mark>');
        });

        return highlighted;
    }

    function escapeRegex(str) {
        return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function createSearchResult(page, query, index) {
        const div = document.createElement('div');
        div.className = 'search-result';
        div.dataset.index = index;
        div.dataset.url = page.url;

        // Create snippet from content (first 150 chars)
        const snippetLength = 150;
        let snippet = page.content.substring(0, snippetLength);
        if (page.content.length > snippetLength) {
            snippet += '...';
        }

        // Highlight query terms in snippet
        const highlightedSnippet = highlightText(escapeHtml(snippet), query);

        div.innerHTML = `
            <div class="search-result-title">${escapeHtml(page.title)}</div>
            <div class="search-result-snippet">${highlightedSnippet}</div>
        `;

        div.addEventListener('click', () => {
            window.location.href = page.url;
        });

        return div;
    }

    function performSearch(query) {
        if (!elements.searchResults) return;

        if (!query || !query.trim()) {
            elements.searchResults.innerHTML = '';
            searchResults = [];
            selectedResultIndex = -1;
            return;
        }

        // Use libsearch to search across all searchable text
        if (!window.LITTERATE_SEARCH_DATA || !window.libsearch) {
            elements.searchResults.innerHTML = '<div class="search-no-results">Search data not available</div>';
            return;
        }

        const pages = window.LITTERATE_SEARCH_DATA.pages;

        // Search function that combines all searchable fields
        const searchableText = (page) => {
            return [
                page.title,
                page.content,
                page.annotations,
                page.headings.map(h => h.text).join(' ')
            ].join(' ');
        };

        // Perform search
        const results = window.libsearch.search(
            pages,
            query,
            searchableText,
            { limit: 20 }
        );

        searchResults = results;
        selectedResultIndex = results.length > 0 ? 0 : -1;

        // Display results
        if (results.length === 0) {
            elements.searchResults.innerHTML = '<div class="search-no-results">No results found</div>';
        } else {
            elements.searchResults.innerHTML = '';
            results.forEach((page, index) => {
                const resultEl = createSearchResult(page, query, index);
                if (index === selectedResultIndex) {
                    resultEl.classList.add('selected');
                }
                elements.searchResults.appendChild(resultEl);
            });
        }
    }

    function navigateResults(direction) {
        if (searchResults.length === 0) return;

        // Remove current selection
        const currentSelected = elements.searchResults.querySelector('.search-result.selected');
        if (currentSelected) {
            currentSelected.classList.remove('selected');
        }

        // Update selected index
        if (direction === 'down') {
            selectedResultIndex = (selectedResultIndex + 1) % searchResults.length;
        } else if (direction === 'up') {
            selectedResultIndex = selectedResultIndex - 1;
            if (selectedResultIndex < 0) {
                selectedResultIndex = searchResults.length - 1;
            }
        }

        // Add new selection
        const newSelected = elements.searchResults.querySelector(`[data-index="${selectedResultIndex}"]`);
        if (newSelected) {
            newSelected.classList.add('selected');
            newSelected.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
    }

    function goToSelectedResult() {
        if (selectedResultIndex >= 0 && selectedResultIndex < searchResults.length) {
            window.location.href = searchResults[selectedResultIndex].url;
        }
    }

    // ===== EVENT HANDLERS =====

    // Burger menu
    if (elements.burgerMenu) {
        elements.burgerMenu.addEventListener('click', () => {
            openOverlay(elements.tocOverlay);
        });
    }

    // Search button
    if (elements.searchBtn) {
        elements.searchBtn.addEventListener('click', () => {
            openOverlay(elements.searchOverlay);
        });
    }

    // Help button
    if (elements.helpBtn) {
        elements.helpBtn.addEventListener('click', () => {
            openOverlay(elements.helpOverlay);
        });
    }

    // Close buttons
    if (elements.closeToc) {
        elements.closeToc.addEventListener('click', () => {
            closeOverlay(elements.tocOverlay);
        });
    }

    if (elements.closeSearch) {
        elements.closeSearch.addEventListener('click', () => {
            closeOverlay(elements.searchOverlay);
        });
    }

    if (elements.closeHelp) {
        elements.closeHelp.addEventListener('click', () => {
            closeOverlay(elements.helpOverlay);
        });
    }

    // Click outside overlay to close
    [elements.tocOverlay, elements.searchOverlay, elements.helpOverlay].forEach(overlay => {
        if (overlay) {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    closeOverlay(overlay);
                }
            });
        }
    });

    // Search input
    if (elements.searchInput) {
        elements.searchInput.addEventListener('input', (e) => {
            performSearch(e.target.value);
        });
    }

    // ===== KEYBOARD SHORTCUTS =====

    document.addEventListener('keydown', (e) => {
        // ESC - close overlays
        if (e.key === 'Escape') {
            closeAllOverlays();
            return;
        }

        // Don't handle other shortcuts if user is typing in an input
        const isTyping = e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA';

        // Space - open search (only if not typing)
        if (e.key === ' ' && !isTyping) {
            e.preventDefault();
            openOverlay(elements.searchOverlay);
            return;
        }

        // ? - open help (only if not typing)
        if (e.key === '?' && !isTyping) {
            e.preventDefault();
            openOverlay(elements.helpOverlay);
            return;
        }

        // Arrow keys - navigate search results (only when search is open)
        if (elements.searchOverlay && elements.searchOverlay.classList.contains('active')) {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                navigateResults('down');
                return;
            }

            if (e.key === 'ArrowUp') {
                e.preventDefault();
                navigateResults('up');
                return;
            }

            // Enter - go to selected result
            if (e.key === 'Enter' && !isTyping) {
                e.preventDefault();
                goToSelectedResult();
                return;
            }
        }
    });

    // ===== INITIALIZATION =====

    console.log('Litterate-MD interactive features loaded');

    // Check if search data is available
    if (window.LITTERATE_SEARCH_DATA) {
        console.log(`Search index loaded with ${window.LITTERATE_SEARCH_DATA.pages.length} pages`);
    } else {
        console.warn('Search data not loaded');
    }

})();
