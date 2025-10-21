const fs = require('fs').promises;
const path = require('path');
const crypto = require('crypto-js');

const DATA_FILE = path.join(__dirname, '../../data/strings.json');

class StringAnalysis {
  constructor() {
    this.init();
  }

  async init() {
    try {
      await fs.access(DATA_FILE);
    } catch (error) {
      // Create file if it doesn't exist
      await fs.writeFile(DATA_FILE, JSON.stringify([]));
    }
  }

  async readData() {
    try {
      const data = await fs.readFile(DATA_FILE, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      return [];
    }
  }

  async writeData(data) {
    await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
  }

  async findAll(filters = {}) {
    const data = await this.readData();
    let filtered = data;

    // Apply filters
    if (filters.is_palindrome !== undefined) {
      filtered = filtered.filter(item => item.properties.is_palindrome === filters.is_palindrome);
    }
    if (filters.min_length !== undefined) {
      filtered = filtered.filter(item => item.properties.length >= filters.min_length);
    }
    if (filters.max_length !== undefined) {
      filtered = filtered.filter(item => item.properties.length <= filters.max_length);
    }
    if (filters.word_count !== undefined) {
      filtered = filtered.filter(item => item.properties.word_count === filters.word_count);
    }
    if (filters.contains_character !== undefined) {
      filtered = filtered.filter(item => 
        item.value.toLowerCase().includes(filters.contains_character.toLowerCase())
      );
    }

    return filtered;
  }

  async findByValue(value) {
    const data = await this.readData();
    return data.find(item => item.value === value);
  }

  async findByHash(hash) {
    const data = await this.readData();
    return data.find(item => item.id === hash);
  }

  async create(stringValue) {
    const data = await this.readData();
    
    // Check if string already exists
    const existing = data.find(item => item.value === stringValue);
    if (existing) {
      throw new Error('String already exists');
    }

    // Calculate properties
    const properties = this.calculateProperties(stringValue);
    
    const newAnalysis = {
      id: properties.sha256_hash,
      value: stringValue,
      properties: properties,
      created_at: new Date().toISOString()
    };

    data.push(newAnalysis);
    await this.writeData(data);
    
    return newAnalysis;
  }

  async delete(value) {
    const data = await this.readData();
    const index = data.findIndex(item => item.value === value);
    
    if (index === -1) {
      throw new Error('String analysis not found');
    }

    data.splice(index, 1);
    await this.writeData(data);
    
    return true;
  }

  calculateProperties(value) {
    const length = value.length;
    const is_palindrome = this.isPalindrome(value);
    const word_count = this.countWords(value);
    const unique_characters = this.countUniqueChars(value);
    const character_frequency_map = this.calculateCharFrequency(value);
    const sha256_hash = this.calculateSHA256(value);

    return {
      length,
      is_palindrome,
      word_count,
      unique_characters,
      character_frequency_map,
      sha256_hash
    };
  }

  isPalindrome(str) {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return cleaned === cleaned.split('').reverse().join('');
  }

  countWords(str) {
    return str.trim() ? str.trim().split(/\s+/).length : 0;
  }

  countUniqueChars(str) {
    return new Set(str).size;
  }

  calculateCharFrequency(str) {
    const frequency = {};
    for (const char of str) {
      frequency[char] = (frequency[char] || 0) + 1;
    }
    return frequency;
  }

  calculateSHA256(str) {
    return crypto.SHA256(str).toString();
  }
}

module.exports = new StringAnalysis();