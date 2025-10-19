/**
 * Simple search library inspired by libsearch
 * Provides fast, index-free full-text search using regex
 */

(function(global) {
    'use strict';

    /**
     * Search through a list of objects using a query string
     * @param {Array} items - Array of objects to search through
     * @param {String} query - Search query
     * @param {Function} accessor - Function to extract searchable text from each item
     * @param {Object} options - Search options
     * @returns {Array} Filtered and ranked results
     */
    function search(items, query, accessor, options = {}) {
        if (!query || query.trim() === '') {
            return items;
        }

        const mode = options.mode || 'fuzzy';  // 'fuzzy' or 'word'
        const caseSensitive = options.caseSensitive || false;
        const limit = options.limit || items.length;

        // Build search pattern
        const tokens = query.trim().split(/\s+/);
        let patterns = [];

        if (mode === 'word') {
            // Whole word matches only
            patterns = tokens.map(token => {
                const escaped = escapeRegex(token);
                return caseSensitive
                    ? new RegExp(`\\b${escaped}\\b`)
                    : new RegExp(`\\b${escaped}\\b`, 'i');
            });
        } else {
            // Fuzzy matching - allow any characters between tokens
            patterns = tokens.map(token => {
                const escaped = escapeRegex(token);
                return caseSensitive
                    ? new RegExp(escaped)
                    : new RegExp(escaped, 'i');
            });
        }

        // Score and filter results
        const results = [];

        for (const item of items) {
            const text = accessor(item);
            let score = 0;
            let matchedTokens = 0;

            for (const pattern of patterns) {
                if (pattern.test(text)) {
                    matchedTokens++;

                    // Simple TF-IDF-like scoring
                    const matches = text.match(new RegExp(pattern.source, pattern.flags + 'g'));
                    if (matches) {
                        score += matches.length;
                    }
                }
            }

            // Only include items that match all tokens
            if (matchedTokens === tokens.length) {
                results.push({
                    item,
                    score,
                    relevance: score / text.length  // Normalize by text length
                });
            }
        }

        // Sort by relevance (higher is better)
        results.sort((a, b) => b.relevance - a.relevance);

        // Return only the items, limited by the limit option
        return results.slice(0, limit).map(r => r.item);
    }

    /**
     * Escape special regex characters
     */
    function escapeRegex(str) {
        return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    // Export to global namespace
    global.libsearch = {
        search
    };

    // Also support window.libsearch format
    if (typeof global.window !== 'undefined') {
        global.window.libsearch = global.libsearch;
    }

})(typeof window !== 'undefined' ? window : global);
