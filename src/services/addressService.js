import pool from "../../config/db.js";
const createAddress = async (addressFields, user_id) => {
  const result = await pool.query(
    "INSERT INTO address (user_id, full_name, phone_number, address_line, city, state, postal_code, country) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *",
    [
      user_id,
      addressFields.full_name,
      addressFields.phone_number,
      addressFields.address_line,
      addressFields.city,
      addressFields.state,
      addressFields.postal_code,
      addressFields.country,
    ],
  );
  return result.rows[0];
};

export { createAddress };
