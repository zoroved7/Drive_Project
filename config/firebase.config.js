const Firebase = require('firebase-admin');
const serviceAccount = require('../drive-491bc-firebase-adminsdk-fbsvc-52be85173f.json')

const firebase = Firebase.initializeApp({
    credential: Firebase.credential.cert(serviceAccount),
    storageBucket:'drive-491bc.firebasestorage.app'
})


module.exports = Firebase;
