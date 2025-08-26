const express=require("express")
const router=express.Router()
const { gettingdata, posting,putting } = require('../controllers/logic');
router.get("/", gettingdata);
router.post("/posting", posting);
router.put("/put/:id",putting)
module.exports = router;