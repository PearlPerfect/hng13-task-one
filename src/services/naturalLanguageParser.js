class NaturalLanguageParser {
  parse(query) {
    if (!query || !query.trim()) {
      throw new Error('Query cannot be empty');
    }

    const queryLower = query.toLowerCase().trim();
    const filters = {};
    const parsedFilters = {};

    // Palindrome detection
    if (this.containsPalindromeTerms(queryLower)) {
      if (this.containsNegation(queryLower)) {
        filters.is_palindrome = false;
        parsedFilters.is_palindrome = false;
      } else {
        filters.is_palindrome = true;
        parsedFilters.is_palindrome = true;
      }
    }

    // Length detection
    const lengthFilters = this.parseLength(queryLower);
    Object.assign(filters, lengthFilters.filters);
    Object.assign(parsedFilters, lengthFilters.parsed);

    // Word count detection
    const wordFilters = this.parseWordCount(queryLower);
    Object.assign(filters, wordFilters.filters);
    Object.assign(parsedFilters, wordFilters.parsed);

    // Character contains detection
    const charFilters = this.parseContainsCharacter(queryLower);
    Object.assign(filters, charFilters.filters);
    Object.assign(parsedFilters, charFilters.parsed);

    return { filters, parsedFilters };
  }

  containsPalindromeTerms(query) {
    const terms = ['palindrome', 'palindromic', 'same forwards and backwards', 'reads the same'];
    return terms.some(term => query.includes(term));
  }

  containsNegation(query) {
    const negations = ['not', 'non', 'no '];
    return negations.some(negation => query.includes(negation));
  }

  parseLength(query) {
    const numbers = query.match(/\b\d+\b/g);
    if (!numbers) return { filters: {}, parsed: {} };

    const number = parseInt(numbers[0]);
    const filters = {};
    const parsed = {};

    if (query.includes('longer than') || query.includes('more than') || query.includes('greater than')) {
      filters.min_length = number + 1;
      parsed.min_length = number + 1;
    } else if (query.includes('shorter than') || query.includes('less than')) {
      filters.max_length = number - 1;
      parsed.max_length = number - 1;
    } else if (query.includes('at least') || query.includes('minimum')) {
      filters.min_length = number;
      parsed.min_length = number;
    } else if (query.includes('at most') || query.includes('maximum')) {
      filters.max_length = number;
      parsed.max_length = number;
    } else if (query.includes('character') && numbers.length === 1) {
      filters.min_length = number;
      filters.max_length = number;
      parsed.length = number;
    }

    return { filters, parsed };
  }

  parseWordCount(query) {
    const filters = {};
    const parsed = {};

    if (query.includes('single word') || query.includes('one word')) {
      filters.word_count = 1;
      parsed.word_count = 1;
    } else if (query.includes('multiple words') || query.includes('multi word')) {
      filters.word_count = 2; // At least 2 words
      parsed.word_count_gt = 1;
    }

    // Check for numeric word counts
    const numbers = query.match(/\b\d+\b/g);
    if (numbers && query.includes('word')) {
      filters.word_count = parseInt(numbers[0]);
      parsed.word_count = parseInt(numbers[0]);
    }

    return { filters, parsed };
  }

  parseContainsCharacter(query) {
    const filters = {};
    const parsed = {};

    // Look for character patterns
    const charPatterns = [
      /containing\s+['"]?([a-zA-Z])['"]?/,
      /with\s+['"]?([a-zA-Z])['"]?/,
      /has\s+['"]?([a-zA-Z])['"]?/,
      /containing\s+the\s+letter\s+([a-zA-Z])/,
      /with\s+the\s+letter\s+([a-zA-Z])/
    ];

    for (const pattern of charPatterns) {
      const match = query.match(pattern);
      if (match) {
        filters.contains_character = match[1].toLowerCase();
        parsed.contains_character = match[1].toLowerCase();
        break;
      }
    }

    // Special character aliases
    const aliases = {
      'first vowel': 'a',
      'vowel a': 'a', 'vowel e': 'e', 'vowel i': 'i', 'vowel o': 'o', 'vowel u': 'u',
      'letter a': 'a', 'letter z': 'z'
    };

    for (const [alias, char] of Object.entries(aliases)) {
      if (query.includes(alias)) {
        filters.contains_character = char;
        parsed.contains_character = char;
        break;
      }
    }

    return { filters, parsed };
  }
}

module.exports = new NaturalLanguageParser();