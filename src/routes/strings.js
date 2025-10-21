const express = require('express');
const router = express.Router();
const stringsController = require('../controllers/stringsController');
const { validateQueryParams } = require('../middlewares/validation');


router.post('/', stringsController.createString);
router.get('/', validateQueryParams, stringsController.listStrings); 
router.get('/:string_value', stringsController.getString);
router.delete('/:string_value', stringsController.deleteString);
router.get('/filter-by-natural-language', stringsController.naturalLanguageFilter); 

module.exports = router;