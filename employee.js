const mongoose = require('mongoose');

const Employee = new mongoose.Schema({
    firstName:String,
    lastName:String,
    email:String,
    phoneNumber:Number,
    employeeId :String,
});

module.exports = mongoose.model(
    'employee', Employee, 'employees');
