const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// Show all students
router.get('/', async (req, res) => {
    try {
        const students = await Student.find();
        res.render('students/index', { students });
    } catch (err) {
        res.send('Error: ' + err);
    }
});

// Show form to add student
router.get('/create', (req, res) => {
    res.render('students/create');
});

// Add new student
router.post('/create', async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();
        res.redirect('/students');
    } catch (err) {
        res.send('Error: ' + err);
    }
});

// Show student details
router.get('/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        res.render('students/details', { student });
    } catch (err) {
        res.send('Error: ' + err);
    }
});

// Show edit form
router.get('/edit/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        res.render('students/edit', { student });
    } catch (err) {
        res.send('Error: ' + err);
    }
});

// Update student
router.post('/edit/:id', async (req, res) => {
    try {
        await Student.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/students');
    } catch (err) {
        res.send('Error: ' + err);
    }
});

// Delete student
router.get('/delete/:id', async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.redirect('/students');
    } catch (err) {
        res.send('Error: ' + err);
    }
});

module.exports = router;
