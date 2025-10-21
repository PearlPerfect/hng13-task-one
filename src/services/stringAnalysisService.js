const StringAnalysis = require('../models/StringAnalysis');

class StringAnalysisService {
  async createStringAnalysis(value) {
    if (!value && value !== '') {
      return { error: "Missing 'value' field", status_code: 400 };
    }

    if (typeof value !== 'string') {
      return { error: "Value must be a string", status_code: 422 };
    }

    try {
      const analysis = await StringAnalysis.create(value);
      return { data: analysis, status_code: 201 };
    } catch (error) {
      if (error.message === 'String already exists') {
        return { error: "String already exists", status_code: 409 };
      }
      return { error: "Failed to process string", details: error.message, status_code: 422 };
    }
  }

  async getStringAnalysis(identifier) {
    try {
      // Try by value first
      let analysis = await StringAnalysis.findByValue(identifier);
      
      // If not found by value, try by hash
      if (!analysis && identifier.length === 64) {
        analysis = await StringAnalysis.findByHash(identifier);
      }

      if (!analysis) {
        return { error: "String analysis not found", status_code: 404 };
      }

      return { data: analysis, status_code: 200 };
    } catch (error) {
      return { error: error.message, status_code: 500 };
    }
  }

  async deleteStringAnalysis(identifier) {
    try {
      // Try by value first
      let analysis = await StringAnalysis.findByValue(identifier);
      
      // If not found by value, try by hash
      if (!analysis && identifier.length === 64) {
        analysis = await StringAnalysis.findByHash(identifier);
      }

      if (!analysis) {
        return { error: "String analysis not found", status_code: 404 };
      }

      await StringAnalysis.delete(analysis.value);
      return { status_code: 204 };
    } catch (error) {
      return { error: error.message, status_code: 500 };
    }
  }

  async getFilteredAnalyses(filters) {
    try {
      const analyses = await StringAnalysis.findAll(filters);
      return { 
        data: analyses, 
        count: analyses.length,
        filters_applied: filters,
        status_code: 200 
      };
    } catch (error) {
      return { error: error.message, status_code: 500 };
    }
  }
}

module.exports = new StringAnalysisService();