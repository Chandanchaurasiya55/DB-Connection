const {Schema,model} = require('mongoose');

const UserSchema = new Schema({
    name: {
        type: String,
        required: true,
        maxlength: 100
    },
    age: {
        type: Number,
        required: true
    },
    weight: {
        type: Number
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const UserModel = model('User', UserSchema);
module.exports = UserModel;
