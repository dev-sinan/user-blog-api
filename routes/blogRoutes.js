
import express from "express";
import { createBlog,getBlogs,getBlogById,getBlogsByUser,updateBlog, deleteBlog,
} from "../controllers/blogController.js";

const router = express.Router();

router.post("/", createBlog);
router.get("/", getBlogs);
router.get("/:id", getBlogById);
router.get("/user/:id", getBlogsByUser);
router.put("/:id", updateBlog);
router.delete("/:id", deleteBlog);

export default router;
