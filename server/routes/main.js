const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

// Home Route
// GET 
router.get('/', async (req, res) => {
   const locals = {
      title: 'Node Js Blogg',
      description: 'Simple blog built with Node.js, Express, and EJS',
   };
   try {
      const data = await Post.find();
      res.render('index', {
         locals, 
         data,
         currentRoute: '/'
       });
   } catch (error) {
      console.log(error);
   }

});

/**
 * GET
 * Post :id
 
 */

router.get('/post/:id', async (req, res) => {


   try {
      const locals = {
         title: 'Node Js Blogg',
         description: 'Simple blog built with Node.js, Express, and EJS',
         currentRoute: '/post/' + req.params.id
      };

      let slug = req.params.id;

      const data = await Post.findById({ _id: slug });
      res.render('post', { locals, data });
   } catch (error) {
      console.log(error);
   }

});


/**
 * POST
 * Post - searchTerm 
 
 */
router.post('/search', async (req, res) => {


   try {
      const locals = {
         title: 'Search',
         description: 'Simple blog built with Node.js, Express, and EJS',
      };

      let searchTerm = req.body.searchTerm;
      const searchNoSpecialChar = searchTerm.replace(/[^a-zA-Z0-9 ]/g, "");

      const data = await Post.find({
         $or: [
            { title: { $regex: new RegExp(searchNoSpecialChar, 'i') } },
            { body: { $regex: new RegExp(searchNoSpecialChar, 'i') } }
         ]

      });
      res.send("search",{
         data,
         locals
      });
   } catch (error) {
      console.log(error);
   }

});





router.get('/about', (req, res) => {
   res.render('about',{
      currentRoute: '/about'
   });
});

module.exports = router;