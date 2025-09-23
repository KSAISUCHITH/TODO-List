const express=require("express");
const bodyParser=require("body-parser");

var app=express();
app.use(express.json());
app.set("view engine","ejs");
app.use(express.static('public'));
app.use(express.urlencoded({extended:true}));
var items=[];

var example="working";
app.get("/",function(req,res){
    res.render("list",{ejes: items});
});


app.post("/",function(req,res){
    
    var item=req.body.first;
    items.push(item);
    res.redirect("/")
});



app.put("/edit",(req,res)=>{
    const index=req.body.index;
    const   newTask=req.body.newTask;

    if(index>=0 && index<items.length){
        items[index]=newTask;
        res.status(200).json({message:"Updates successfully"});
    }
    else{
        res.status(400).json({message:"Invalid "});
    }
})

app.post("/delete", function (req, res) {
    const index = req.body.taskIndex; 
    items.splice(index, 1);           
    res.redirect("/");               
});



app.listen(800,function(){
    console.log("Server Started");
});
