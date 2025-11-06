
import express from "express";
import mongoose from "mongoose";
import { UserModel } from "./db.js";
import jwt from "jsonwebtoken"


const app=express();
const JWT_SECRET='mohit232323'

mongoose.connect('mongodb+srv://mohitarya294:123mohit@cluster1.708n0.mongodb.net/new-start-Practice')

app.use(express.json())

function Middleware(req,res,next){

const token= req.headers.token;
const decodedData=jwt.verify(token,JWT_SECRET)

if(decodedData){
    req.userId=decodedData.id
    next()
}else{
res.status(401).json({
    msg:'incorrect credentials'
})
}

}


app.post('/signup',async(req,res)=>{

    const username=req.body.username;
    const email=req.body.email;
    const password=req.body.password;

    await UserModel.create({
        username,
        email,
        password
    })

    

    res.json({
        msg:'signup successful'
    })

})

app.post('/signin',async(req,res)=>{

    const username=req.body.username;
    const password=req.body.password;

   const finduser= await UserModel.findOne({
        username,
        password
    })

    if(finduser){
       const token= jwt.sign({
            id:finduser._id
         },JWT_SECRET)
         res.json({

            token:token

         })
    }else{
       res.status(404).json({msg:'cannot find this user'   })
    }
  

})

app.get('/show',Middleware,async(req,res)=>{

    const userId=req.userId;

  const user= await UserModel.findOne({
   _id:userId
  })

  if(!user){
    res.status(404).json({msg:'cannot find this user'   })
  }
  res.json({
    username:user.username,

  })



})

app.put('/update',Middleware,async(req,res)=>{

    const userId=req.userId;
    const username=req.body.username;
    const password=req.body.password;

    const updateUser=await UserModel.findOneAndUpdate({
       
       _id: userId
    },{
        username:username,
        password:password
    },{new:true})

    if(!updateUser){
        res.status(404).json({
            msg:'invalid user'
        })
    }
    res.json({
      msg:'update successfully'
    })

})

app.delete('/delete',Middleware,async(req,res)=>{

    const userId=req.userId;

    const findUser=await UserModel.findOneAndDelete({ _id:userId  })

    if(!findUser){
        res.status(404).json({
            msg:'cant find this user'
        })
    }

    res.json({msg:'deleted successfully'})


})



app.listen(3000)