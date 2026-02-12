import  app  from "./index";
import { connectDB } from "./config/db"


const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try{
        await connectDB();

        app.listen(PORT,()=>{
            console.log(`Server is running on Port ${PORT}`);
        })

    }catch(error){
        console.error("Failed to connect DB");
        process.exit(1);
    }
};

startServer();