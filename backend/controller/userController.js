import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db from "../dbConfig/db.js"; // your MySQL connection
import dotenv from "dotenv";
dotenv.config();

export const registerUser = async (req, res) => {
  try {
    const { name, address, phone, nic, password } = req.body;

    // 1️⃣ Validate input
    if (!name || !password || !nic || !address || !phone) {
      return res.json({ success: false, message: "Missing Details" });
    }

    if (password.length < 8) {
      return res.json({ success: false, message: "Enter a strong password" });
    }

    // 2️⃣ Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3️⃣ Check if user already exists (by nic_no or phone_no)
    const checkQuery = "SELECT * FROM user_register WHERE nic_no = ?";
    db.query(checkQuery, [nic], (err, results) => {
      if (err) return res.json({ success: false, message: err.message });
      if (results.length > 0) {
        return res.json({ success: false, message: "User already exists" });
      }

      // 4️⃣ Insert new user
      const insertQuery =
        "INSERT INTO user_register (full_name, address, phone_no, nic_no, password) VALUES (?, ?, ?, ?, ?)";
      db.query(
        insertQuery,
        [name, address, phone, nic, hashedPassword],
        (err, result) => {
          if (err) return res.json({ success: false, message: err.message });

          const userId = result.insertId; // MySQL auto-increment ID
          const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
            expiresIn: "1d",
          });

          res.json({ success: true, token });
        }
      );
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};


export const loginUser = (req, res) => {
  try {
    const { nic, password } = req.body;

    // 1️⃣ Validate input
    if (!nic || !password) {
      return res.json({ success: false, message: "Missing NIC or password" });
    }

    // 2️⃣ Check if user exists
    const query = "SELECT * FROM user_register WHERE nic_no = ?";
    db.query(query, [nic], async (err, results) => {
      if (err) return res.json({ success: false, message: err.message });

      if (results.length === 0) {
        return res.json({ success: false, message: "User not found" });
      }

      const user = results[0];

      // 3️⃣ Compare passwords
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.json({ success: false, message: "Invalid password" });
      }

      // 4️⃣ Generate JWT token
      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
        expiresIn: "1d",
      });

      res.json({ success: true, token });
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Get User Data
export const getProfile = (req, res) => {
  try {
    const userId = req.userId;

    const query = "SELECT id, full_name, address, phone_no, nic_no FROM user_register WHERE id = ?";
    db.query(query, [userId], (err, results) => {
      if (err) return res.json({ success: false, message: err.message });
      if (results.length === 0) return res.json({ success: false, message: "User not found" });

      const userData = results[0];
      res.json({ success: true, userData });
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export const updateProfile = (req, res) => {
  try {
    const userId = req.userId; // from auth middleware
    const { full_name, phone_no, address } = req.body;

    // 1️⃣ Validate input
    if (!full_name || !phone_no || !address) {
      return res.json({
        success: false,
        message: "All fields are required",
      });
    }

    // 2️⃣ Optional: Phone validation (Pakistan)
    const phoneRegex = /^03\d{9}$/;
    if (!phoneRegex.test(phone_no)) {
      return res.json({
        success: false,
        message: "Invalid phone number",
      });
    }

    // 3️⃣ Update query
    const updateQuery = `
      UPDATE user_register
      SET full_name = ?, phone_no = ?, address = ?
      WHERE id = ?
    `;

    db.query(
      updateQuery,
      [full_name, phone_no, address, userId],
      (err, result) => {
        if (err) {
          return res.json({ success: false, message: err.message });
        }

        if (result.affectedRows === 0) {
          return res.json({
            success: false,
            message: "User not found",
          });
        }

        res.json({
          success: true,
          message: "Profile updated successfully",
        });
      }
    );
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export const forgotPassword = async (req, res) => {
  try {
    const { nic, phone, newPassword } = req.body;

    // 1️⃣ Validate input
    if (!nic || !phone || !newPassword) {
      return res.json({
        success: false,
        message: "Missing required fields",
      });
    }

    if (newPassword.length < 8) {
      return res.json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    // 2️⃣ Check user by CNIC
    const query = "SELECT * FROM user_register WHERE nic_no = ?";
    db.query(query, [nic], async (err, results) => {
      if (err) {
        return res.json({ success: false, message: err.message });
      }

      if (results.length === 0) {
        return res.json({
          success: false,
          message: "User not found",
        });
      }

      const user = results[0];

      // 3️⃣ Match phone number
      if (user.phone_no !== phone) {
        return res.json({
          success: false,
          message: "CNIC and mobile number do not match",
        });
      }

      // 4️⃣ Hash new password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword, salt);

      // 5️⃣ Update password
      const updateQuery =
        "UPDATE user_register SET password = ? WHERE nic_no = ?";

      db.query(updateQuery, [hashedPassword, nic], (err, result) => {
        if (err) {
          return res.json({ success: false, message: err.message });
        }

        res.json({
          success: true,
          message: "Password updated successfully",
        });
      });
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};
