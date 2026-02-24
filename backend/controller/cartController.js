import db from "../dbConfig/db.js"; // your MySQL connection
import dotenv from "dotenv";
dotenv.config();


const makeFullUrl = (path, folder = "assets/uploads") =>
  path ? `http://localhost/fbranch/admin/${folder}/${path}` : null;


export const placeOrder = async (req, res) => {
  try {
    const { notes = "", item_details } = req.body;
    const user_id = req.userId;

    if (!user_id) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    if (!item_details || item_details.length === 0) {
      return res.status(400).json({ success: false, message: "Cart is empty" });
    }

    const status = "Pending";
    const date = new Date();

    const query = `
      INSERT INTO user_orders (user_id, date, notes, item_details, status)
      VALUES (?, ?, ?, ?, ?)
    `;

    await db.promise().query(query, [
      user_id,
      date,
      notes,
      JSON.stringify(item_details), // IMPORTANT
      status,
    ]);

    return res.json({
      success: true,
      message: "Order placed successfully",
    });
  } catch (error) {
    console.error("PLACE ORDER ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


// get user order data
export const getOrders = async (req, res) => {
  try {
    const user_id = req.userId;

    const [orders] = await db.promise().query(
      `SELECT id, date, status, notes, item_details 
       FROM user_orders 
       WHERE user_id = ? 
       ORDER BY date DESC`,
      [user_id]
    );

    const formattedOrders = [];

    orders.forEach(order => {
      const itemDetails = order.item_details || '';

      // ✅ Regex to split on commas that are outside parentheses
      const products = itemDetails.match(/[^,]+\(.*?\)/g) || [];

      products.forEach(productStr => {
        let name = '', size = '-', quantity = '-';

        const [namePart, rest] = productStr.split('(');
        name = namePart ? namePart.replace(/^"+|"+$/g, '').trim() : '';

        if (rest) {
          const sizeMatch = rest.match(/Size:\s*([^,)]+)/);
          const qtyMatch = rest.match(/Qty:\s*(\d+)/);

          if (sizeMatch) size = sizeMatch[1].trim();
          if (qtyMatch) quantity = qtyMatch[1].trim();
        }

        formattedOrders.push({
          order_id: order.id,
          name,
          size,
          quantity,
          date: order.date,
          status: order.status,
          notes: order.notes || '',
          image: "/placeholder.png",
        });
      });
    });

    return res.json({
      success: true,
      orders: formattedOrders
    });

  } catch (error) {
    console.error("GET ORDERS ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch orders"
    });
  }
};





// get Cart data 
export const getCartProducts = (req, res) => {
  try {
    const { productIds } = req.body;

    // ✅ Validate input
    if (!Array.isArray(productIds) || productIds.length === 0) {
      return res.status(200).json({
        success: true,
        products: [],
      });
    }

    // ✅ Create SQL placeholders (?, ?, ?)
    const placeholders = productIds.map(() => "?").join(",");

    const query = `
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
      WHERE p.product_id IN (${placeholders})
      GROUP BY p.product_id
    `;

    db.query(query, productIds, (err, results) => {
      if (err) {
        console.error("Cart Products SQL Error:", err);
        return res.status(500).json({
          success: false,
          message: "Database error",
        });
      }

      // ✅ Normalize response
      const products = results.map((item) => ({
        product_id: item.product_id,
        product_name: item.product_name,
        category_id: item.category_id,
        category_name: item.category_name,
        product_image: item.product_image
          ? makeFullUrl(item.product_image)
          : null,
        stock: Number(item.stock) || 0,
        price: Number(item.price) || 0,
      }));

      return res.status(200).json({
        success: true,
        products,
      });
    });
  } catch (error) {
    console.error("Cart Controller Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};



