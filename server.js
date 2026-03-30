import app from "./src/app.js"
import connectToDB from "./src/config/database.js"


const PORT = 3000

await connectToDB()

app.listen(PORT,()=>{
    console.log(`server is running at port ${PORT}`);
})
