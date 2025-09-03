const express=require('express');
const edit=express.Router();
const bd=require('../database/home');
const Home=require('../model/model');

edit.get('/edit/:id',(req,res)=>{
  const id=req.params.id;
  Home.fetchall().then(([kamna])=>{
    if(kamna.length>0){
      const data=kamna[0];
      res.render('edit',{item:data});
    }
  }).catch(err =>{
    console.log("this is the error from the edit page ",err);
  })



  edit.post('/edit/:id', (req, res) => {
  const id = req.params.id;
  const { name1, password } = req.body; // jo form me fields hain

  db.execute('UPDATE fav SET name1 = ?, password = ? WHERE id = ?', [name1, password, id])
    .then(() => {
      res.redirect('/datapart'); // update ke baad list par wapas
    })
    .catch(err => console.log(err));
});
  console.log("this is the id from the edit section or  route",id);
})
module.exports=edit;