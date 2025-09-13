const express =require('express');
const jwt=require('jsonwebtoken')
const app=express()
const cors=require('cors');
app.use(cors())
const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://vishnuprasad2016venugopal:lm5guDv5xopEfFmZ@cluster0.miyljse.mongodb.net/blog?retryWrites=true&w=majority&appName=Cluster0');

const {UserModel,BlogModel} =require('./model');
const {UserObject, BlogObject } = require('./errorhandling');
const {authenticateToken}=require('./middleware')

app.use(express.json())

app.post("/signup",function(req,res){
    const response = UserObject.safeParse(req.body);
    if (!response.success){
        res.json({
                "status": "Error occurred"
        })
    }
    else{
    const username= req.body.username;
    const password=req.body.password;

    UserModel.findOne({username:username}).then((user) =>{
        if(user){
            res.send("Already signed up")
        }
        else 
        {
            UserModel.countDocuments().then((count) => {
                UserModel.create({
                    username:username,
                    password:password,
                    id:count
                }).then(()=> {
                    res.send("user signed up")
                })
            })
                
        }
    })
    }
})

app.post("/signin",function(req,res){
    const response = UserObject.safeParse(req.body);
    if (!response.success){
        res.json({
                "status": "Error occurred"
        })
    }
    else{
        const username= req.body.username;
        const password=req.body.password;

        UserModel.findOne({username:username,password:password}).then((user) =>{
                if(user){
                    const token = jwt.sign({ username }, "123random");
                    res.send({token:token})
                }
                else{
                    res.send({token:"not signed up"})
                }
        })
    }    
});

app.post("/blog",authenticateToken,function(req,res){
    const response = BlogObject.safeParse(req.body);
    if (!response.success){
        res.json({
                "status": "Error Occurred"
        })
    }
    else{
        const blogtitle=req.body.blog;
        const name=req.username;
        UserModel.findOne({username:name}).then((user) =>{
                if(user){
                    BlogModel.create({
                        id: user.id,
                        blog: blogtitle,
                        blogid:Math.random()
                    }).then(()=>{
                        res.send("addedblog")
                    })
                
                }
        }) 
    }
})


app.post("/delblog",authenticateToken,function(req,res){
    const name=req.username;
    const delblogid=req.body.blogid;
    UserModel.findOne({username:name}).then((user) =>{
            if(user){
                BlogModel.deleteOne({blogid:delblogid}).then(()=>{
                    res.send({message:"deleted"})
                })
            
            }
    })

})
// app.post("/userblogs",authenticateToken,function(req,res){
//     const name=req.username;
//     UserModel.findOne({username:name}).then((user) =>{
//         if(user){
//             BlogModel.find({id:user.id}).then((blogs)=>{
//                 const allblog=blogs.map(u => u.blog)
//                 res.send(allblog)
//             })    
//         }
//         })
// })  

app.post("/userblogs", authenticateToken, function (req, res) {
    const name = req.username;
    UserModel.findOne({ username: name }).then((user) => {
        if (user) {
            BlogModel.find({ id: user.id }).then((blogs) => {
                res.send(blogs); // send full objects: blog, blogid, id
            });
        }
    });
});


app.get("/allblogs",function(req,res){
    BlogModel.find().then((blogs)=>{
                const allblog=blogs.map(u => u.blog)
                res.send(allblog)
            }) 
})

app.listen(3000)