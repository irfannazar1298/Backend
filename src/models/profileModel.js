const fs = require('fs');
const path = require('path');
const { uploadsDirectory } = require('../config/multer');

let profiles = [];
let nextId = 1;

function publicProfile(profile) {
    return { ...profile };
}

function removeAvatar(profile) {
    if (!profile?.avatar) return;

    const fileName = path.basename(profile.avatar);
    const filePath = path.join(uploadsDirectory, fileName);
    if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
    }
}

const profileModel = {
    create(data) {
        const profile = {
            id: nextId++,
            name: data.name,
            email: data.email,
            bio: data.bio || '',
            avatar: data.avatar || null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        profiles.push(profile);
        return publicProfile(profile);
    },

    findAll() {
        return profiles.map(publicProfile);
    },

    findById(id) {
        const profile = profiles.find((item) => item.id === Number(id));
        return profile ? publicProfile(profile) : null;
    },

    update(id, data) {
        const index = profiles.findIndex((item) => item.id === Number(id));
        if (index === -1) return null;

        if (data.avatar && profiles[index].avatar && data.avatar !== profiles[index].avatar) {
            removeAvatar(profiles[index]);
        }

        profiles[index] = {
            ...profiles[index],
            ...data,
            id: profiles[index].id,
            createdAt: profiles[index].createdAt,
            updatedAt: new Date().toISOString()
        };
        return publicProfile(profiles[index]);
    },

    delete(id) {
        const index = profiles.findIndex((item) => item.id === Number(id));
        if (index === -1) return null;

        const [deleted] = profiles.splice(index, 1);
        removeAvatar(deleted);
        return publicProfile(deleted);
    }
};

module.exports = profileModel;
