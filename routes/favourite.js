const express=require('express');
const db=require('../database/home');
const Home=require('../model/model');
const favourite=express.Router();

favourite.get('/favourite',(req,res)=>{
  db.execute("SELECT * from fav").then(([result])=>{
    console.log(result);
    res.render('favourite',{arr:result});
  }).catch(err =>{
    console.log("errror in the favourite page basir");
  })
  console.log("you are in the favourite page doxt simply")
})
module.exports=favourite;