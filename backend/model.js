const mongoose=require('mongoose');

const UserSchema= new mongoose.Schema({
    username:String,
    password:String,
    id:Number
});

const BlogSchema= new mongoose.Schema({
    id:Number,
    blog:String,
    blogid:Number
});

const UserModel =mongoose.model('users',UserSchema); 

const BlogModel =mongoose.model('blogs',BlogSchema);

module.exports = {
    UserModel,
    BlogModel
    
};