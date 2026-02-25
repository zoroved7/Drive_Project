const multer = require('multer');
const firebasestorage = require('multer-firebase-storage');
const firebase = require('./firebase.config');
const serviceAccount = require('../drive-491bc-firebase-adminsdk-fbsvc-52be85173f.json')


const storage = firebasestorage({
    credentials: firebase.credential.cert(serviceAccount),
    bucketName:'drive-491bc.firebasestorage.app/',
    unique:true, 
})

const upload = multer({
    storage:storage
})

module.exports = upload;