const express=require('express');
const Home=require('../model/model');
const detail=express.Router();
const path=require('path');
const fs=require('fs');

// let arr=[];
const creatpath=path.join(__dirname,'../','/data','basir.json');
detail.get('/detail/:id',(req,res)=> {
  const id=req.params.id;
  console.log(id);
  const arr=[];

  Home.fetchall().then(([result])=>{
    const kam=result.find(item => item.id ==id);
    arr.push(kam);
    res.render('detail',{arr:arr});

  }).catch(err =>{
    console.log("there is an error accurs simply ",err);
    res.status(404).send('<h2> server not working </h2>');
  })

})
module.exports=detail;