const express=require('express');
const path=require('path');
const home=require('./routes/home');
const datapart=require('./routes/datapart');
const detail=require('./routes/detail');
const fav=require('./routes/fav');
const favourite=require('./routes/favourite');
const delete1=require('./routes/delete1');
const edit=require('./routes/edit');
const app=express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));
//this is the code for the using 

app.use(home);
app.use(datapart);
app.use(detail);
app.use(fav);
app.use(favourite);
app.use(delete1);
app.use(edit);

const port=8242;
app.listen(port,()=>{
  console.log(`server is Running http://localhost:${port}`);
})