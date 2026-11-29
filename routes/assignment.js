let express = require('express');
let router = express.Router();

// connect my router with my model
let Assignment = require('../models/assignment');

/* Read operation: GET /assignments */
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
        console.log(err);
        // still pass a title and an empty list so the page can display the error
        res.status(500).render('Assignment/list', {
            title: 'Assignments',
            Assignmentlist: [],
            error: 'Error on server'
        });
    }
});

/* Create operation */

/* Update operation */

/* Delete operation */

module.exports = router;