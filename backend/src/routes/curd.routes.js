const express = require("express");
const router = express.Router();

const noteController = require("../controllers/note.controller");
const middleware = require("../middleware/auth.middleware")
router.post("/createNote",middleware.authMiddleware,noteController.createNote);

router.get("/getNotes",middleware.authMiddleware,noteController.getNote);

router.put("/updateNote/:id",middleware.authMiddleware,noteController.updateNote);
router.delete("/deleteNote/:id",middleware.authMiddleware,noteController.deleteNote)


module.exports = router;