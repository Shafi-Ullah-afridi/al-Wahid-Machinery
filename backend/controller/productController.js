import db from "../dbConfig/db.js"; // MySQL pool
import dotenv from "dotenv";
dotenv.config();

/* ---------------- HELPERS ---------------- */
const makeFullUrl = (path, folder = "assets/uploads") => {
  if (!path || !path.trim()) {
    return `http://localhost/fbranch/admin/${folder}/default.png`;
  }
  return `http://localhost/fbranch/admin/${folder}/${path.replace(/[\r\n\t]/g, "").trim()}`;
};

const parsePhoneNumbers = (phoneString) =>
  phoneString ? phoneString.split(",").map((p) => p.trim()) : [];

/* ---------------- CATEGORIES ---------------- */
export const getCategories = async (req, res) => {
  try {
    const [results] = await db.query(`
      SELECT category_id, category_name, category_image 
      FROM add_category 
      ORDER BY category_name ASC
    `);

    const categories = results.map(cat => ({
      category_id: cat.category_id,
      category_name: cat.category_name,
      category_image: makeFullUrl(cat.category_image)
    }));

    res.json({ success: true, categories });
  } catch (err) {
    console.error("Get Categories Error:", err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ---------------- PRODUCTS ---------------- */
export const getProducts = async (req, res) => {
  try {
    let { category, search, page = 1, limit = 24 } = req.query;
    page = Number(page);
    limit = Number(limit);
    const offset = (page - 1) * limit;

    let query = `
      SELECT 
        p.product_id,
        p.product_name,
        p.category_id,
        c.category_name,
        c.description AS category_description,
        MIN(pi.image_name) AS product_image,
        IFNULL(SUM(s.product_qty), 0) AS stock,
        (
          SELECT s2.cost
          FROM store s2
          WHERE s2.product_id = p.product_id
          ORDER BY s2.insertion_date DESC, s2.store_id DESC
          LIMIT 1
        ) AS price
      FROM add_product p
      LEFT JOIN add_category c ON p.category_id = c.category_id
      LEFT JOIN product_image pi ON p.product_id = pi.product_id
      LEFT JOIN store s ON p.product_id = s.product_id
      WHERE 1=1
    `;

    const values = [];
    if (category && !isNaN(category)) {
      query += " AND p.category_id = ?";
      values.push(category);
    }
    if (search) {
      query += " AND p.product_name LIKE ?";
      values.push(`%${search}%`);
    }

    query += `
      GROUP BY p.product_id
      ORDER BY c.category_name, p.product_name
      LIMIT ? OFFSET ?
    `;
    values.push(limit, offset);

    const [results] = await db.query(query, values);

    const products = results.map(item => ({
      ...item,
      product_image: makeFullUrl(item.product_image),
      stock: Number(item.stock),
      price: Number(item.price) || 0,
    }));

    // Total count
    let countQuery = "SELECT COUNT(*) AS total FROM add_product p WHERE 1=1";
    const countValues = [];
    if (category && !isNaN(category)) {
      countQuery += " AND p.category_id = ?";
      countValues.push(category);
    }
    if (search) {
      countQuery += " AND p.product_name LIKE ?";
      countValues.push(`%${search}%`);
    }

    const [countRes] = await db.query(countQuery, countValues);
    const total = countRes[0].total;

    res.json({ success: true, products, total });

  } catch (err) {
    console.error("Get Products Error:", err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ---------------- CONTACT INFO ---------------- */
export const getContactInfo = async (req, res) => {
  try {
    const [results] = await db.query(`
      SELECT email, phone_no, shopaddress, lat, lng
      FROM top_data
      ORDER BY top_id DESC
      LIMIT 1
    `);

    if (!results.length) return res.status(404).json({ success: false, message: "No contact data found" });

    const contact = results[0];
    res.json({
      success: true,
      data: {
        email: contact.email,
        phone_no: parsePhoneNumbers(contact.phone_no),
        shopaddress: contact.shopaddress,
        lat: contact.lat,
        lng: contact.lng,
      },
    });

  } catch (err) {
    console.error("Get Contact Info Error:", err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ---------------- SETTINGS ---------------- */
export const getSettings = async (req, res) => {
  try {
    const [results] = await db.query("SELECT show_price FROM settings LIMIT 1");
    const show_price = results[0] ? Boolean(results[0].show_price) : true;
    res.json({ success: true, show_price });
  } catch (err) {
    console.error("Get Settings Error:", err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ---------------- CAROUSEL ---------------- */
export const getCarousel = async (req, res) => {
  try {
    const [results] = await db.query("SELECT * FROM carousel ORDER BY carousel_id DESC");
    const carousel = results.map(item => ({
      id: item.carousel_id,
      header: item.header,
      description: item.description,
      picture: makeFullUrl(item.picture, ""),
    }));
    res.json({ success: true, carousel });
  } catch (err) {
    console.error("Get Carousel Error:", err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ---------------- SINGLE PRODUCT ---------------- */
export const singleProduct = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id || isNaN(id)) return res.status(400).json({ success: false, message: "Invalid product ID" });

    const [results] = await db.query(`
      SELECT 
        p.product_id,
        p.product_name,
        p.category_id,
        c.category_name,
        MIN(pi.image_name) AS product_image,
        IFNULL(SUM(s.product_qty), 0) AS stock,
        (
          SELECT s2.cost
          FROM store s2
          WHERE s2.product_id = p.product_id
          ORDER BY s2.insertion_date DESC, s2.store_id DESC
          LIMIT 1
        ) AS price
      FROM add_product p
      LEFT JOIN add_category c ON p.category_id = c.category_id
      LEFT JOIN product_image pi ON p.product_id = pi.product_id
      LEFT JOIN store s ON p.product_id = s.product_id
      WHERE p.product_id = ?
      GROUP BY p.product_id
      LIMIT 1
    `, [id]);

    if (!results.length) return res.status(404).json({ success: false, message: "Product not found" });

    const product = results[0];
    res.json({ success: true, product: { ...product, product_image: makeFullUrl(product.product_image), stock: Number(product.stock), price: Number(product.price) || 0 } });
  } catch (err) {
    console.error("Single Product Error:", err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ---------------- RELATED PRODUCTS ---------------- */
export const relatedProducts = async (req, res) => {
  try {
    const { categoryId, excludeId } = req.params;
    const [results] = await db.query(`
      SELECT 
        p.product_id,
        p.product_name,
        MIN(pi.image_name) AS product_image,
        IFNULL(SUM(s.product_qty), 0) AS stock,
        (
          SELECT s2.cost
          FROM store s2
          WHERE s2.product_id = p.product_id
          ORDER BY s2.insertion_date DESC, s2.store_id DESC
          LIMIT 1
        ) AS price
      FROM add_product p
      LEFT JOIN product_image pi ON p.product_id = pi.product_id
      LEFT JOIN store s ON p.product_id = s.product_id
      WHERE p.category_id = ? AND p.product_id != ?
      GROUP BY p.product_id
      LIMIT 6
    `, [categoryId, excludeId]);

    const products = results.map(item => ({
      ...item,
      product_image: makeFullUrl(item.product_image),
      stock: Number(item.stock),
      price: Number(item.price) || 0
    }));

    res.json({ success: true, products });
  } catch (err) {
    console.error("Related Products Error:", err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ---------------- PRODUCT IMAGES ---------------- */
export const getProductImages = async (req, res) => {
  try {
    let { offset = 0, limit } = req.query;
    offset = Number(offset);
    const useLimit = limit ? Number(limit) : null;

    let sql = `
      SELECT p.product_id, MIN(pi.image_name) AS product_image
      FROM add_product p
      LEFT JOIN product_image pi ON p.product_id = pi.product_id
      GROUP BY p.product_id
      ORDER BY p.product_id DESC
    `;

    const values = useLimit !== null ? [offset, useLimit] : [];

    if (useLimit !== null) {
      sql += " LIMIT ?, ?";
    }

    const [results] = await db.query(sql, values);

    const images = results.map(item => ({
      ...item,
      product_image: makeFullUrl(item.product_image),
    }));

    res.json({ success: true, images });
  } catch (err) {
    console.error("Get Product Images Error:", err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};
