import Blog from "../models/Blog.js";
import User from "../models/User.js";


export const createBlog = async (req, res) => {
  try {
    const blog = await Blog.create(req.body);
    res.status(201).json(blog);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


export const getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().populate("userId", "name email");
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const getBlogById =async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate("userId", "name email");
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Blogs by User
export const getBlogsByUser = async (req, res) => {
  try {
    const blogs = await Blog.find({ userId: req.params.id });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const updateBlog =async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    res.json({ message: "Blog deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};