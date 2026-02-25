const mongoose = require('mongoose');
// const fileschema = new mongoose.Schema({
//     filename:{
//         path:{
//             type:String, 
//             required:[true , 'Path is required']
//         },
//         originalname:{
//             type: String, 
//             required:[true , 'Original name is required']
//         },
//         user:{
//             type:mongoose.Schema.Types.ObjectId,
//             ref:'users',
//             required:[true , 'User is required']
//         }
//     }
// })

// const file = mongoose.model('file' , fileschema)
// module.exports = file;

const fileSchema = new mongoose.Schema({
    path: {
        type: String,
        required: [true, 'Path is required']
    },
    originalname: {
        type: String,
        required: [true, 'Original name is required']
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: [true, 'User is required']
    }
});

module.exports = mongoose.model('file', fileSchema);