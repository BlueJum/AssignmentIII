let express = require('express');
let router = express.Router();

// connect my router with my model
let Assignment = require('../models/assignment');
const assignment = require('../models/assignment');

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
router.get('/add', async(req,res,next)=>{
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
router.post('/add', async (req, res, next) => {
    try {
        // The four fields we expect from the form
        let newAssignment = Assignment({
            title: req.body.title,
            course: req.body.course,
            dueDate: req.body.dueDate,
            status: req.body.status
        });
        assignment.create(newAssignment).then(()=>{
            res.redirect('/assignments')   // Go back to the list
            });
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
router.get('/edit/:id', async(req,res,next)=>{});
// POST operation 
router.post('/edit/:id', async(req,res,next)=>{});

// Delete operation 
router.get('/delete/:id', async(req,res,next)=>{});

module.exports = router