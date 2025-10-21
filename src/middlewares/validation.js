const validateQueryParams = (req, res, next) => {
  const errors = [];
  const { 
    is_palindrome, 
    min_length, 
    max_length, 
    word_count, 
    contains_character
  } = req.query;

  // List of ALLOWED query parameters
  const allowedParams = [
    'is_palindrome', 
    'min_length', 
    'max_length', 
    'word_count', 
    'contains_character'
  ];

  // Check for UNKNOWN parameters
  const queryParams = Object.keys(req.query);
  const unknownParams = queryParams.filter(param => !allowedParams.includes(param));
  
  if (unknownParams.length > 0) {
    errors.push(`Unknown query parameters: ${unknownParams.join(', ')}. Allowed parameters: ${allowedParams.join(', ')}`);
  }

  // Validate 'is_palindrome' parameter - must be 'true' or 'false'
  if (is_palindrome !== undefined) {
    if (is_palindrome !== 'true' && is_palindrome !== 'false') {
      errors.push('is_palindrome must be either "true" or "false"');
    }
  }

  // Validate 'min_length' parameter - must be a positive integer
  if (min_length !== undefined) {
    const minLength = parseInt(min_length);
    if (isNaN(minLength) || minLength < 0 || !Number.isInteger(minLength)) {
      errors.push('min_length must be a positive integer');
    }
  }

  // Validate 'max_length' parameter - must be a positive integer
  if (max_length !== undefined) {
    const maxLength = parseInt(max_length);
    if (isNaN(maxLength) || maxLength < 0 || !Number.isInteger(maxLength)) {
      errors.push('max_length must be a positive integer');
    }
  }

  // Validate that max_length is greater than min_length if both are provided
  if (min_length !== undefined && max_length !== undefined) {
    const minLength = parseInt(min_length);
    const maxLength = parseInt(max_length);
    if (maxLength < minLength) {
      errors.push('max_length must be greater than or equal to min_length');
    }
  }

  // Validate 'word_count' parameter - must be a positive integer
  if (word_count !== undefined) {
    const wordCount = parseInt(word_count);
    if (isNaN(wordCount) || wordCount < 0 || !Number.isInteger(wordCount)) {
      errors.push('word_count must be a positive integer');
    }
  }

  // Validate 'contains_character' parameter - must be a single character
  if (contains_character !== undefined) {
  // Convert to string and trim in case there are any whitespace issues
  const char = String(contains_character).trim();
  
  if (char.length !== 1) {
    errors.push('contains_character must be a single character');
  } else if (!/^[a-zA-Z]$/.test(char)) {
    errors.push('contains_character must be a letter (a-z, A-Z)');
  }
}
  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Invalid query parameters',
      details: errors.join('; '),
      status_code: 400
    });
  }

  next();
};

module.exports = {
  validateQueryParams
};