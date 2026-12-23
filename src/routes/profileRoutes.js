const express = require('express');
const { upload } = require('../config/multer');
const asyncHandler = require('../utils/asyncHandler');
const {
    createProfile,
    getProfiles,
    getProfileById,
    updateProfile,
    deleteProfile
} = require('../controllers/profileController');

const router = express.Router();

router.post('/', upload.single('avatar'), asyncHandler(createProfile));
router.get('/', asyncHandler(getProfiles));
router.get('/:id', asyncHandler(getProfileById));
router.put('/:id', upload.single('avatar'), asyncHandler(updateProfile));
router.delete('/:id', asyncHandler(deleteProfile));

module.exports = router;
