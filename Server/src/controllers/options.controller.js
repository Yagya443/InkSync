const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const setOption = async (req, res) => {
    try {
        const { name, value } = req.body;

        if (!value || value <= 0) {
            return res.status(400).json({ error: "A valid price is required" });
        }

        const ownerId = req.user.id;
        const option = await prisma.printingOption.upsert({
            where: {
                ownerId_name: {
                    ownerId,
                    name,
                },
            },
            update: {
                value: value,
            },
            create: {
                ownerId,
                name,
                value: value,
            },
        });
        res.status(200).json({ option });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Something went wrong in Set Option Controller",
        });
    }
};

const getMyOptions = async (req, res) => {
    try {
        const options = await prisma.printingOption.findMany({
            where: { ownerId: req.user.id },
        });
        res.status(200).json({ options });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Something went wrong in getMyOptions Controller",
        });
    }
};

const setShopStatus = async (req, res) => {
    try {
        const current = await prisma.stationaryOwner.findUnique({
            where: { id: req.user.id },
            select: { isOpen: true },
        });

        const owner = await prisma.stationaryOwner.update({
            where: { id: req.user.id },
            data: { isOpen: !current.isOpen },
            select: { id: true, isOpen: true },
        });

        res.status(200).json({ owner });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "Something went wrong in Shop Status Controller",
        });
    }
};

const deleteOptions = async (req, res) => {
    try {
        const name = req.params.name;

        const deletedOption = await prisma.printingOption.delete({
            where: {
                ownerId_name: {
                    ownerId: req.user.id,
                    name,
                },
            },
        });
        return res.status(200).json({
            message: "Printing option deleted successfully",
            option: deletedOption,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong while deleting printing option",
        });
    }
};

const updateOptionStatus = async (req, res) => {
    try {
        const name = req.params.name;
        const { isActive } = req.body;

        if (typeof isActive !== "boolean") {
            return res.status(400).json({
                error: "isActive must be a boolean",
            });
        }

        const updatedOption = await prisma.printingOption.update({
            where: {
                ownerId_name: {
                    ownerId: req.user.id,
                    name,
                },
            },
            data: {
                isActive,
            },
        });

        return res.status(200).json({
            message: "Printing option status updated successfully",
            option: updatedOption,
        });
    } catch (error) {
        console.error(error);

        if (error.code === "P2025") {
            return res.status(404).json({
                error: "Printing option not found",
            });
        }

        return res.status(500).json({
            error: "Unable to update printing option status",
        });
    }
};

module.exports = { setOption, getMyOptions, setShopStatus, deleteOptions,updateOptionStatus };