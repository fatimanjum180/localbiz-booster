const express=require('express')

const router=express.Router()

const Form=require('./../model/formSchema')

router.post('/',async (req,res)=>{
    try{
        const data= req.body;
        const newData= new Form(data);
        const response=await newData.save();
        res.json({message:"Data sent Succesffully",response})

    }
    catch(error){
        res.send({message:error.message})

    }
})

router.get('/',async(req,res)=>{
    try{
        const data = await Form.find();
        res.json(data)
    }
        catch(error){
        res.send({message:error.message})

    }
    
})


router.put('/:id',async (req,res)=>{
    try{
        const id=req.params.id;
        const data= req.body;
        const updated=await Form.findByIdAndUpdate(id,data,{
            new:true,
            runValidators:true
        })

        res.json(updated);
    }
        catch(error){
        res.send({message:error.message})

    }
})



router.delete('/:id',async(req,res)=>{
    const id=req.params.id;
    try{
        const deleted=await Form.findByIdAndDelete(id);
        res.json(deleted)
    }
        catch(error){
        res.send({message:error.message})

    }
})


module.exports=router;