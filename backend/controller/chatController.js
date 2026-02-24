import db from "../dbConfig/db.js"; // your MySQL connection
import dotenv from "dotenv";
dotenv.config();

// GET /api/chatbot-rules
export const getRules = async (req, res) => {
  const sql = "SELECT * FROM chatbot_rules ORDER BY id ASC";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ success: false, message: err.message });

    const rules = results.map(rule => ({
      id: rule.id,
      keywords: rule.keywords.split(",").map(k => k.trim().toLowerCase()),
      reply: rule.reply
    }));

    res.json({ success: true, rules });
  });
};
