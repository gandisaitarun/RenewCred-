const mongoose = require("mongoose");
const Page = require("../models/Page");

const normalizeBlocks = (blocks = []) =>
  blocks
    .map((block, index) => ({
      ...block,
      order: Number.isFinite(block.order) ? block.order : index,
    }))
    .sort((a, b) => a.order - b.order);

const getAllPages = async (_req, res) => {
  try {
    const pages = await Page.find().sort({ createdAt: -1 });
    return res.status(200).json(pages);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getPageByIdentifier = async (req, res) => {
  try {
    const { identifier } = req.params;

    const query = mongoose.Types.ObjectId.isValid(identifier)
      ? { _id: identifier }
      : { slug: identifier.toLowerCase() };

    const page = await Page.findOne(query);

    if (!page) {
      return res.status(404).json({ message: "Page not found" });
    }

    return res.status(200).json(page);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const createPage = async (req, res) => {
  try {
    const { title, slug, blocks = [] } = req.body;

    if (!title || !slug) {
      return res.status(400).json({ message: "title and slug are required" });
    }

    const existingPage = await Page.findOne({ slug: slug.toLowerCase() });
    if (existingPage) {
      return res.status(409).json({ message: "Slug already exists" });
    }

    const page = await Page.create({
      title,
      slug: slug.toLowerCase(),
      blocks: normalizeBlocks(blocks),
    });

    return res.status(201).json(page);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const updatePage = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, slug, blocks } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid page id" });
    }

    const page = await Page.findById(id);
    if (!page) {
      return res.status(404).json({ message: "Page not found" });
    }

    if (title) {
      page.title = title;
    }

    if (slug) {
      page.slug = slug.toLowerCase();
    }

    if (Array.isArray(blocks)) {
      page.blocks = normalizeBlocks(blocks);
    }

    await page.save();
    return res.status(200).json(page);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Slug already exists" });
    }

    return res.status(500).json({ message: error.message });
  }
};

const deletePage = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid page id" });
    }

    const page = await Page.findByIdAndDelete(id);
    if (!page) {
      return res.status(404).json({ message: "Page not found" });
    }

    return res.status(200).json({ message: "Page deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllPages,
  getPageByIdentifier,
  createPage,
  updatePage,
  deletePage,
};
