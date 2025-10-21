# String Analyzer API

A RESTful API for analyzing text strings and providing detailed linguistic statistics including word count, character count, sentence analysis, and readability metrics.

## Features

- **Word Analysis**: Count words, find longest word, calculate average word length
- **Character Analysis**: Count characters (with/without spaces), vowels, consonants
- **Text Structure**: Sentence count, paragraph count
- **Readability Metrics**: Estimated reading time and speaking time
- **RESTful API**: Clean JSON responses with proper error handling
- **Input Validation**: Comprehensive validation for text input

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Development**: Nodemon for auto-restart
- **Environment Management**: Dotenv

## Project Structure
task_one_string_analyzer/
├── src/
│ ├── controllers/ # Route controllers
│ ├── models/ # Data models
│ ├── services/ # Business logic
│ ├── routes/ # API routes
│ └── middleware/ # Custom middleware
├── server.js # Application entry point
├── package.json # Dependencies and scripts
├── .env # Environment variables
└── README.md # Project documentation

text

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/PearlPerfect/hng13-task-one
   cd hng13-task-one
Install dependencies

bash
npm install
Set up environment variables

bash
cp .env.example .env
Edit .env with your configuration:

env
PORT=8080
NODE_ENV=development

Start the development server

bash
npm run dev
API Endpoints
Analyze Text
Endpoint: POST /string

Description: Analyzes the provided text(value) and returns comprehensive statistics

Request Body:

json
{
  "value": "Your text to analyze here."
}
Response:

json
{
  "success": true,
  "data": {
    "wordCount": 5,
    "characterCount": 21,
    "sentenceCount": 1,
    "paragraphCount": 1,
    "vowelCount": 7,
    "consonantCount": 11,
    "longestWord": "analyze",
    "averageWordLength": "4.20",
    "readingTime": "0.03",
    "speakingTime": "0.03"
  }
}
Health Check
Endpoint: GET /health

Description: Check if the API is running

Response:

json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
Usage Examples
Using cURL
bash
curl -X POST http://localhost:3000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello world! This is a test string."}'

Available Scripts
npm start - Start the production server
npm run dev - Start the development server with nodemon
npm test - Run tests (if configured)

Error Handling
The API returns appropriate HTTP status codes and error messages:
200 - Success
400 - Bad Request (invalid input)
404 - Not Found
500 - Internal Server Error
Example error response:

json
{
  "success": false,
  "error": "value is required",
  "message": "Please provide text to analyze"
}
Development
Prerequisites
Node.js (version 14 or higher)

npm or yarn

Setting up for Development/Contributing
Fork the repository

Create a feature branch: git checkout -b feature/your-feature
Make your changes
Test your changes: npm test
Commit your changes: git commit -m 'Add some feature'
Push to the branch: git push origin feature/your-feature
Submit a pull request

Environment Variables
Variable	Description	Default
PORT	Server port number	3000
NODE_ENV	Environment mode	development


License
This project is licensed under the MIT License - see the LICENSE file for details.

Acknowledgments
Built as part of HNG internship program
Express.js community for excellent documentation
Node.js for robust runtime environmen