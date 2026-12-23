const profileModel = require('../models/profileModel');
const AppError = require('../utils/AppError');

const cleanProfileBody = (body) => {
    const allowed = {};
    if (body.name !== undefined) allowed.name = body.name.trim();
    if (body.email !== undefined) allowed.email = body.email.trim();
    if (body.bio !== undefined) allowed.bio = body.bio;
    return allowed;
};

const validateProfile = (data, isUpdate = false) => {
    if (!isUpdate || data.name !== undefined) {
        if (!data.name || typeof data.name !== 'string') {
            throw new AppError('Name is required', 400);
        }
    }

    if (!isUpdate || data.email !== undefined) {
        if (!data.email || typeof data.email !== 'string') {
            throw new AppError('Email is required', 400);
        }
    }
};

const createProfile = (req, res) => {
    const data = cleanProfileBody(req.body);
    validateProfile(data);

    if (req.file) {
        data.avatar = `/uploads/${req.file.filename}`;
    }

    const profile = profileModel.create(data);
    res.status(201).json({
        success: true,
        message: 'Profile created successfully',
        data: profile
    });
};

const getProfiles = (_req, res) => {
    res.status(200).json({
        success: true,
        message: 'Profiles fetched successfully',
        data: profileModel.findAll()
    });
};

const getProfileById = (req, res) => {
    const profile = profileModel.findById(req.params.id);
    if (!profile) throw new AppError('Profile not found', 404);

    res.status(200).json({
        success: true,
        message: 'Profile fetched successfully',
        data: profile
    });
};

const updateProfile = (req, res) => {
    const data = cleanProfileBody(req.body);
    validateProfile(data, true);

    if (req.file) {
        data.avatar = `/uploads/${req.file.filename}`;
    }

    const profile = profileModel.update(req.params.id, data);
    if (!profile) throw new AppError('Profile not found', 404);

    res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        data: profile
    });
};

const deleteProfile = (req, res) => {
    const profile = profileModel.delete(req.params.id);
    if (!profile) throw new AppError('Profile not found', 404);

    res.status(200).json({
        success: true,
        message: 'Profile deleted successfully',
        data: profile
    });
};

module.exports = {
    createProfile,
    getProfiles,
    getProfileById,
    updateProfile,
    deleteProfile
};
