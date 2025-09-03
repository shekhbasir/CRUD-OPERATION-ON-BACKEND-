const express=require('express');
const home=express.Router();

home.get('/',(req,res)=>{
  console.log("this is thee home page ");
  res.render('home')
})
module.exports=home;