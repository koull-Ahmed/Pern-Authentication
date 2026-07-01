import pkg from "pg"
import  dotenv  from "dotenv"

dotenv.config();
const {Pool} = pkg ; 
const  pool =new Pool ({
    user: process.env.DB_USER,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,  // must match .env
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
})
pool.on("connect",()=>{
    console.log("Connected to the database");
    
})
pool.on("error",()=>{
    console.log("database error".err);
    
})
export default pool ; 