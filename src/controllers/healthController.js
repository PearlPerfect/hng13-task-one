const StringAnalysis = require('../models/StringAnalysis');

class HealthController {
  async getHealth(req, res) {
    const data = await StringAnalysis.readData();
    
    res.json({
      status: "healthy",
      total_analyses: data.length,
      service: "String Analyzer API",
      version: "1.0.0"
    });
  }
}

module.exports = new HealthController();