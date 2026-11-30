let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');
const passport = require('passport');
let DB = require('../config/db');
let assignment = require('../models/assignment');
let userModel = require('../models/user');
let User = userModel.User;

// Connect my router with my model
let Assignment = require('../models/assignment');
function requireAuth(req,res,next){
    if(!req.isAuthenticated()){
        return res.redirect('/login');
    }
    next();
}


// Read operation
router.get('/', async (req, res, next) => {
    try {
        // find() gets every document; sort({dueDate: 1}) puts the soonest deadline first
        const Assignmentlist = await Assignment.find().sort({ dueDate: 1 });
        res.render('Assignment/list', {
            title: 'Assignments',
            Assignmentlist: Assignmentlist
        });
    }
    catch (err) {
        console.error(err);
        res.render('Assignment/list', {
            error: 'Error on server'
        });
    }
});

// Create/Add operation 
// GET operation 
router.get('/add', requireAuth, async(req,res,next)=>{
    try {
        res.render('Assignment/add',{
            title:'Add assignment'
        });
    }
    catch (err) {
        console.error(err);
        res.render('Assignment/list', {
            error: 'Error on server'
        });
    }

});
// POST operation 
router.post('/add', requireAuth, async (req, res, next) => {
    try {
        // The four fields we expect from the form
        let newAssignment = Assignment({
            "title": req.body.title,
            "course": req.body.course,
            "dueDate": req.body.dueDate,
            "status": req.body.status
        });
        await Assignment.create(newAssignment);
        res.redirect('/assignments')   // Goes back to the list
    }
    catch (err) {
        console.error(err);
        res.render('Assignment/list', {
            error: 'Error on server'
        });
    }
});

// Update operation 
// GET operation 
router.get('/edit/:id', requireAuth, async(req,res,next)=>{
    try{
        const id = req.params.id;
        const editObj = await Assignment.findById(id);
        res.render('Assignment/edit',{
            title:'Edit Assignment',
            Assignment: editObj
        })
    }
    catch (err) {
        console.error(err);
        res.render('Assignment/list', {
            error: 'Error on server'
        });
    }
});
// POST operation 
router.post('/edit/:id', requireAuth, async(req,res,next)=>{    
    try {
        let id = req.params.id;
        let updateObj = Assignment({
            "_id":id,
            "title": req.body.title,
            "course": req.body.course,
            "dueDate": req.body.dueDate,
            "status": req.body.status
        })
        await Assignment.findByIdAndUpdate(id,updateObj).then(()=>{
        res.redirect('/assignments')
        })
    }

    catch (err) {
        console.error(err);
        res.render('Assignment/list', {
            error: 'Error on server'
        });
    }
});
// Delete operation 
router.get('/delete/:id', requireAuth, async(req,res,next)=>{
    try{
        let id = req.params.id;
        Assignment.deleteOne({_id:id}).then(()=>{
            res.redirect('/assignments')
        })
    }
    catch(err)
    {
        console.error(err);
        res.render('Assignment/list',{
            error:'Error on server'
        })
    }
});

module.exports = router