const mysql=require('mysql2');
const pool=mysql.createPool({
  host:"localhost",
  user:'root',
  password:'basir@786',
  database:'pl2'
})
module.exports=pool.promise();