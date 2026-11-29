const { default: mongoose, Collection} = require("mongoose");

let AssignmentModel = mongoose.Schema({
    title: String,
    course: String,
    dueDate: Date,
    status: String
},
{
    collection:"Status"
})

module.exports=mongoose.model('Assignment',AssignmentModel);