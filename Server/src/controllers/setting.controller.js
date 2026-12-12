const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const getShopProfile = async (req, res) => {
    try {
        const profile = await prisma.stationaryOwner.findUnique({
            where: { id: req.user.id },
            select: {
                id: true,
                shopName: true,
                ownerName: true,
                email: true,
                location: true,
                isOpen: true,
            },
        });
        return res.status(200).json({ profile });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Something went wrong while fetching shop profile",
        });
    }
};

const updateprofile = async (req, res) => {
    try {
        const { shopName, ownerName, email, location } = req.body;

        const data = {
            shopName,
            ownerName,
            email,
            location,
        };

        const updatedProfile = await prisma.stationaryOwner.update({
            where: { id: req.user.id },
            data,
            select: {
                id: true,
                shopName: true,
                ownerName: true,
                email: true,
                location: true,
                isOpen: true,
            },
        });

        return res.status(200).json({
            message: "Profile updated successfully",
            profile: updatedProfile,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong while updating shop profile",
        });
    }
};

module.exports = { getShopProfile,updateprofile };