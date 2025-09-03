const express=require('express');
const fav=express.Router();
const Home=require('../model/model');
const db=require('../database/home');

fav.get('/fav/:id',(req,res)=>{
  const id=req.params.id;

  Home.fetchall().then(([result])=>{
    const kal=result.find(item => item.id==id);
    db.execute('INSERT into fav(id,name1,password)values(?,?,?)',[kal.id,kal.name1,kal.password]).then(()=>{
      console.log("kaam completed");
    })

  })
  console.log("this is the id for the favourite ");
  console.log(id);
})
module.exports=fav;