import student from "../models/student.js";
import product from "../models/product.js";

//create
export  const addProduct =async(req, res)=>{
    try{
        const {pname,pprice,pimage} = req.body;
        const newProduct = await product.create({
            pname: pname,
            pprice:pprice,
            pimage:pimage 
        })   
        res.json({
            message:"data added successfully",
            success:true
        }) 
    }catch (error){
        console.log(error)
         res.json({
            message:"failed to add the data",
            success:false
        }) 
    }
}
//retrieve all data
export const getProduct=async(req,res)=>{
    try{
        const products =await product.find()
        res.json({
            message:"data retrieved",
            success:true,
            data:products
        })

    }catch(error) {
        res.json({
            message:"data retrieval failed",
            success:false

    })
}
}
//single data using id
export const getSingleItem =async(req,res)=>{
    try{
        const prodId = req.params.id;
        const prodData=await product.findById(prodId)
        res.json({
            message:"I got the information",
            success:true,
            info:prodData
        })
    }catch (error) {
        console.log(error)
         res.json({
            message:"I didnot get the data",
            success:false
         })

    }
}

//delete
export const deleteProduct =async(req,res)=>{
    try{
     const prodId=req.params.pid;
     const  delProd = await product.findByIdAndDelete(prodId)
     res.json({
        message:"product deleted successfully",
        success:true
     })
    }catch(error){
        console.log(error)
        res.json({
        message:"product deletion failed",
        success:false
     })     
    }
}

//update
export const updateProduct =async(req,res)=>{
    try{
          const prodId=req.params.prid;
          const {pname,pprice,pimage}=req.body
          const upData=await product.findByIdAndUpdate(prodId,
            {pname:pname,
             pprice:pprice,
             pimage:pimage},{new:true})
             res.json({
        message:"product updated successfully",
        success:true,
        data:upData
     })
    }

    catch(error){
        console.log(error)
        res.json({
        message:"product updation failed",
        success:false
     })

    }
}
