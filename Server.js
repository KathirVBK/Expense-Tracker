const express = require("express");
const mongoose = require("mongoose");
const cors=require("cors")
const app = express();
const PORT = 5555;

// Middleware to parse JSON request bodies
app.use(express.json());
app.use(cors())

// Connect to MongoDB
mongoose.connect("mongodb+srv://kathirec23_db_user:vbk241005@cluster0.lnavhzg.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error.message);
  });

// Schema & Model
const expenseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true
  }
});

const Expense = mongoose.model("Expense", expenseSchema);

// Create Expense
app.post("/post", async (req, res) => {
  try {
    const { title, amount } = req.body;

    const newExpense = new Expense({
      title,
      amount
    });

    await newExpense.save();
    res.json({ message: "Expense created successfully", expense: newExpense });
  } catch (error) {
    res.status(500).json({ message: "Error creating expense", error: error.message });
  }
});

// Test Route
app.get("/get",async (req,res)=>{
    try{
        const expenses= await Expense.find();
        res.json({message:"Expense retrived successfully",expenses})
    }
    catch(error){
        console.log({message:"Error in retriving data",error})
    }
});
app.delete("/delete/:id",async (req,res)=>{
    try{
        const{id}=req.params
    await Expense.findByIdAndDelete(id);
    res.json({message:"Expense deleted successfully"})
    }
    catch(error){
        res.json({message:"Error deleting expense",error:error})
    }
})

// Start Server
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
