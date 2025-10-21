const stringAnalysisService = require('../services/stringAnalysisService');
const naturalLanguageParser = require('../services/naturalLanguageParser');

class StringsController {
  async createString(req, res) {
    const { value } = req.body;
    const result = await stringAnalysisService.createStringAnalysis(value);
    
    if (result.error) {
      return res.status(result.status_code).json({
        error: result.error,
        details: result.details,
        status_code: result.status_code
      });
    }

    res.status(result.status_code).json(result.data);
  }

  async getString(req, res) {
    const { string_value } = req.params;
    const result = await stringAnalysisService.getStringAnalysis(string_value);
    
    if (result.error) {
      return res.status(result.status_code).json({
        error: result.error,
        status_code: result.status_code
      });
    }

    res.status(result.status_code).json(result.data);
  }

  async deleteString(req, res) {
    const { string_value } = req.params;
    const result = await stringAnalysisService.deleteStringAnalysis(string_value);
    
    if (result.error) {
      return res.status(result.status_code).json({
        error: result.error,
        status_code: result.status_code
      });
    }

    res.status(result.status_code).send();
  }

  async listStrings(req, res) {
    const filters = {
      is_palindrome: req.query.is_palindrome ? req.query.is_palindrome === 'true' : undefined,
      min_length: req.query.min_length ? parseInt(req.query.min_length) : undefined,
      max_length: req.query.max_length ? parseInt(req.query.max_length) : undefined,
      word_count: req.query.word_count ? parseInt(req.query.word_count) : undefined,
      contains_character: req.query.contains_character
    };

    // Remove undefined filters
    Object.keys(filters).forEach(key => {
      if (filters[key] === undefined) {
        delete filters[key];
      }
    });

    const result = await stringAnalysisService.getFilteredAnalyses(filters);
    
    if (result.error) {
      return res.status(result.status_code).json({
        error: result.error,
        status_code: result.status_code
      });
    }

    res.status(result.status_code).json({
      data: result.data,
      count: result.count,
      filters_applied: result.filters_applied
    });
  }

  async naturalLanguageFilter(req, res) {
    const { query } = req.query;

    if (!query || !query.trim()) {
      return res.status(400).json({
        error: "Query parameter is required",
        status_code: 400
      });
    }

    try {
      const { filters, parsedFilters } = naturalLanguageParser.parse(query);
      const result = await stringAnalysisService.getFilteredAnalyses(filters);
      
      if (result.error) {
        return res.status(result.status_code).json({
          error: result.error,
          status_code: result.status_code
        });
      }

      res.status(result.status_code).json({
        data: result.data,
        count: result.count,
        interpreted_query: {
          original: query,
          parsed_filters: parsedFilters
        }
      });
    } catch (error) {
      if (error.message === 'Query cannot be empty') {
        return res.status(400).json({
          error: "Unable to parse natural language query",
          details: error.message,
          status_code: 400
        });
      }
      
      return res.status(422).json({
        error: "Query parsed but resulted in conflicting filters",
        details: error.message,
        status_code: 422
      });
    }
  }
}

module.exports = new StringsController();