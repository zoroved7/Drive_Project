const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username:{
        type : String, 
        require:true, 
        trim:true, 
        lowercase:true, 
        unique:true, 
        minlength:[3 , 'Username must be at least 3 character long']
    }, 

    email:{
        type : String, 
        require:true, 
        trim:true, 
        lowercase:true, 
        unique:true, 
        minlength:[13 , 'Username must be at least 13 character long']
    },
    password: {
        type : String, 
        require:true, 
        trim:true, 
        minlength:[5 , 'Username must be at least  c5haracter long']
    }
    
})

const user = mongoose.model('user',userSchema)
module.exports = user;