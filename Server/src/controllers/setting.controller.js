const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const getShopProfile=async(req,res)=>{
    try {
        const profile = await prisma.findUnique({
            where: { shopId: req.user.id },
            select:{
                id: true,
                shopName: true,
                ownerName: true,
                email: true,
                location: true,
                isOpen: true,
            }
        })
        return res.status(200).json({ profile });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Something went wrong while fetching shop profile",
        });
    }
}

module.exports={getShopProfile}