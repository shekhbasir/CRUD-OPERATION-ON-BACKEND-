const db=require('../database/home');
module.exports=class Home{
constructor(name1,password){
  this.id=Math.floor(Math.random()*1000000).toString();
  this.name1=name1;
  this.password=password;
}
save(){
  
  return db.execute('insert into basir(id,name1,password) values(?,?,?)',[this.id,this.name1,this.password]);

}
static fetchall(){
  return db.execute('SELECT *from basir');
}
}