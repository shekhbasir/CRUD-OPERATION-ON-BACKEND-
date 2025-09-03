const express=require('express');
const datapart=express.Router();
const Home=require('../model/model');
const { resume } = require('../database/home');
let arr=[];

datapart.post('/datapart',(req,res)=>{
const {name1,password}=req.body;
const creatingobj=new Home(name1,password);
creatingobj.save()
 Home.fetchall()
.then(([result])=>{
  console.log(result);
  arr.push(result);
  res.render('datapart',{arr:result});
}).catch(error =>{
  console.log("this is the error from the code ",error);
})
})

datapart.get('/datapart',(req,res)=>{
  res.render('datapart',{arr:arr});
})


module.exports=datapart;