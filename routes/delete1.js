const express=require('express');
const delete1=express.Router();
const db=require('../database/home');
const Home=require('../model/model');

delete1.get('/delete1/:id',(req,res)=>{
const id=req.params.id;
Home.fetchall().then(([result])=>{
  const jam=result.find(item => item.id==id);
  if(!jam){
    res.status(404).send('SoRrY SeRvEr IS NoT WoRkInG');
  }


  db.execute('DELETE from fav where id=?',[id]);
})

console.log(id,"this is the id from the delete opertaion ");
})

module.exports=delete1;