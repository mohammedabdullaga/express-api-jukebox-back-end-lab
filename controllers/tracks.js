const express = require('express');

const Track = require('../models/track');
const router = express.Router();

router.post('/', async (req,res) => {
    try {
        const track = await Track.create(req.body);
        res.status(200).json({track})
    } catch (error) {
        console.log(error)
        res.status(500).json({error: 'faild to create The track'})
    }
})


module.exports = router