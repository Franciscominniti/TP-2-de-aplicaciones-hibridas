import Product from "../models/Product.js";

// Helpers: parseo de querys
const toInt = (v, d) => (Number.isNaN(parseInt(v)) ? d : parseInt(v));

export const list = async (req, res) => {
  const {
    q,              // búsqueda
    min, max,       // filtros por precio
    sort = "createdAt", // campo a ordenar
    order = "desc", // asc|desc
    page = 1,
    limit = 10
  } = req.query;

  const $and = [{ active: true }];

  if (q) $and.push({ $text: { $search: q } });
  if (min) $and.push({ price: { $gte: Number(min) } });
  if (max) $and.push({ price: { ...(min ? {} : { $gte: 0 }), $lte: Number(max) } });

  const query = { $and };

  const currentPage = toInt(page, 1);
  const perPage = Math.min(toInt(limit, 10), 50);
  const skip = (currentPage - 1) * perPage;

  const sortObj = { [sort]: order === "asc" ? 1 : -1 };

  const [items, total] = await Promise.all([
    Product.find(query).sort(sortObj).skip(skip).limit(perPage),
    Product.countDocuments(query),
  ]);

  res.json({
    total,
    page: currentPage,
    pages: Math.ceil(total / perPage),
    items
  });
};

export const getOne = async (req, res) => {
  const item = await Product.findOne({ _id: req.params.id, active: true });
  if (!item) return res.status(404).json({ error: "Producto no encontrado" });
  res.json(item);
};

export const create = async (req, res) => {
  const { name, description, price, stock, tags } = req.body;
  const product = await Product.create({
    name,
    description,
    price,
    stock,
    tags,
    owner: req.user?.id
  });
  res.status(201).json(product);
};

export const update = async (req, res) => {
  const { id } = req.params;
  const updated = await Product.findOneAndUpdate(
    { _id: id, active: true },
    req.body,
    { new: true, runValidators: true }
  );
  if (!updated) return res.status(404).json({ error: "Producto no encontrado" });
  res.json(updated);
};

export const remove = async (req, res) => {
  const { id } = req.params;
  const deleted = await Product.findOneAndUpdate(
    { _id: id, active: true },
    { active: false },
    { new: true }
  );
  if (!deleted) return res.status(404).json({ error: "Producto no encontrado" });
  res.json({ ok: true });
};
