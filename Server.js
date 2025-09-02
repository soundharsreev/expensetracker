const express=require("express")
const mongoose=require("mongoose")
const cors = require("cors")
const app = express()
const PORT=3333;
app.use(express.json());
app.use(cors())

mongoose.connect("mongodb+srv://soundharsreeei23_db_user:BITexpense123@cluster0.uxcsnmm.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
.then(()=>{
    console.log("connected to mongodb");
})
.catch((error)=>{
    console.log(error)
});

const expenseSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    amount:{
        type:Number,
        required:true
    }
})

const Expense = mongoose.model("Expense",expenseSchema);




app.post("/post",async(req,res)=>{
    try{    
         const{title,amount}=req.body;
         const NewExpense=new Expense({
            title,
            amount
         })
         await NewExpense.save();
         res.json({message:"Expense created suceesfully",expense:NewExpense});
    }catch(error){
        res.send({message:"Error creating expense",error:error.message})
    }
   
});
app.get("/get",async(req,res)=>{
    try{
       const expense = await Expense.find();
       res.json({message:"expense retiered successfully",expense})
    }catch(error){
        res.join({message:"error deleting expense",error:error.message})
    }
})

app.delete("/delete/:id",async(req,res)=>{
    try{
        const{id}=req.params;
        await Expense.findByIdAndDelete(id);
        res.json({message:"Expense deleted successfully"});
    } catch(error){
        res.json({message:"error deleting expense",error:error.message})
    }

})



app.listen(PORT ,()=>{
    console.log(`server is connected to port ${PORT} sucessfully`)
});