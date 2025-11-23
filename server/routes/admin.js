const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const adminLayout = '../views/layouts/admin';

// check Login 
const authMiddleware = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
}





// GET 
// Admin - Login Page 

router.get('/admin', async (req, res) => {

    try {

        const locals = {
            title: 'Admin',
            description: 'Simple blog built with Node.js, Express, and EJS',
        };

        res.render('admin/index', { locals, layout: adminLayout });
    } catch (error) {
        console.log(error);
    }

});


// POST
// Admin - Login Page
router.post('/admin', async (req, res) => {

    try {
        const { username, password } = req.body;

        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ message: 'Invalid username or password' });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Invalid username or password' });
        }
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);
        res.cookie('token', token, { httpOnly: true });
        res.redirect('/dashboard');
        // res.status(200).json({ message: 'Login successful', token });

    } catch (error) {
        console.log(error);
    }

});

// GET
// DashBoard

router.get('/dashboard', authMiddleware, async (req, res) => {

    try {
        const locals = {
            title: 'Dashboard',
            description: 'Simple blog built with Node.js, Express, and EJS',
        };
        const data = await Post.find();
        res.render('admin/dashboard', {
            locals,
            data,
            layout: adminLayout
        });
    } catch (error) {
        console.log(error);

    }

})


// GET
// Admin - Create New Post

router.get('/add-post', authMiddleware, async (req, res) => {

    try {
        const locals = {
            title: 'Add Post',
            description: 'Simple blog built with Node.js, Express, and EJS',
        };
        const data = await Post.find();
        res.render('admin/add-post', {
            locals,
            data,
            layout: adminLayout
        });
    } catch (error) {
        console.log(error);

    }

})


// POST
// Admin - Create New Post

router.post('/add-post', authMiddleware, async (req, res) => {

    try {

        console.log(req.body);
        try {
            const newPost = new Post({
                title: req.body.title,
                body: req.body.body,
            });
            await Post.create(newPost);
            res.redirect('/dashboard');

        } catch (error) {
            console.log(error);
        }




    } catch (error) {
        console.log(error);

    }

})

// GET
// Admin - Create New Post

router.get('/edit-post/:id', authMiddleware, async (req, res) => {

    try {
        const locals = {
            title: 'Edit Post',
            description: 'Simple blog built with Node.js, Express, and EJS',
        };
        const data = await Post.findOne({ _id: req.params.id });
        res.render('admin/edit-post', {
            locals,
            data,
            layout: adminLayout
        });
    } catch (error) {
        console.log(error);

    }

})



// PUT
// Admin - Create New Post

router.put('/edit-post/:id', authMiddleware, async (req, res) => {

    try {
        await Post.findByIdAndUpdate(req.params.id, {
            title: req.body.title,
            body: req.body.body,
            updatedAt: Date.now()
        });
        res.redirect(`/edit-post/${req.params.id}`);
    } catch (error) {
        console.log(error);

    }

})

// DELETE
// Admin - Delete Post

router.delete('/delete-post/:id', authMiddleware, async (req, res) => {

    try {
        await Post.deleteOne({ _id: req.params.id });
        res.redirect('/dashboard');
    } catch (error) {
        console.log(error);

    }

})









// POST
// Admin - Register Page
router.post('/register', async (req, res) => {

    try {
        const { username, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);

        try {
            const user = await User.create({ username, password: hashedPassword });
            res.status(201).json({ message: 'User registered successfully', user });
        } catch (error) {
            if (error.code === 11000) {
                res.status(400).json({ message: 'Username already exists' });
            } else {
                res.status(500).json({ message: 'Internal server error' });
            }
        }

    } catch (error) {
        console.log(error);
    }




});



// Get
// Admin - logout
router.get('/logout', authMiddleware, (req, res) => {
    res.clearCookie('token');
    // res.json({ message: 'Logged out successfully' });
    res.redirect('/');
});


module.exports = router;