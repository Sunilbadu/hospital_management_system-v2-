import asyncHandler from "../utils/asyncHandler.js";

const registerAdmin = asyncHandler (async(req,res)=>{
    res.status(200).json({
        message: "gu khau babau majja le "
    })
})

export {registerAdmin}