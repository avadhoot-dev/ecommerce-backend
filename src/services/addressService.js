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

const setDefaultAddress = async (user_id, address_id) => {
  const client = await pool.connect();
  let rollbackError;
  try {
    await client.query("BEGIN");
    await client.query(
      `UPDATE address
SET is_default = FALSE
WHERE user_id = $1;`,
      [user_id],
    );

    const result = await client.query(
      `UPDATE address
SET is_default = TRUE
WHERE user_id = $1 and address_id = $2 RETURNING *`,
      [user_id, address_id],
    );

    if (result.rows.length === 0) {
      await client.query("ROLLBACK");
      return null;
    } else {
      const address = result.rows[0];
      await client.query("COMMIT");
      return address;
    }
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch (err) {
      rollbackError = err;
    }
    throw error;
  } finally {
    client.release(rollbackError);
  }
};

const getAllAddress = async (user_id) => {
  const result = await pool.query("SELECT * FROM address WHERE user_id = $1", [
    user_id,
  ]);
  return result.rows;
};

const getAddressById = async (user_id, address_id) => {
  const result = await pool.query(
    "SELECT * FROM address WHERE address_id = $1 and user_id = $2",
    [address_id, user_id],
  );
  if (result.rows.length === 0) {
    return null;
  }
  return result.rows[0];
};

const updateAddress = async (user_id, address_id, updated_data) => {
  const fields = [];
  const values = [];
  let index = 1;

  for (const key of [
    "full_name",
    "phone_number",
    "address_line",
    "city",
    "state",
    "postal_code",
    "country",
  ]) {
    if (updated_data[key] !== undefined) {
      fields.push(`${key} = $${index}`);
      values.push(updated_data[key]);
      index++;
    }
  }
  if (fields.length === 0) {
    return "NO_FIELDS";
  }
  values.push(address_id);
  const addressIdParam = index++;
  values.push(user_id);
  const userIdParam = index;

  const query = `
    UPDATE address
    SET ${fields.join(", ")}
    WHERE address_id = $${addressIdParam} AND user_id = $${userIdParam}
    RETURNING *
  `;
  const result = await pool.query(query, values);
  if (result.rows.length === 0) {
    return null;
  }
  return result.rows[0];
};

const deleteAddress = async (user_id, address_id) => {
  const result = await pool.query(
    `DELETE FROM address WHERE user_id = $1 and address_id = $2 RETURNING *`,
    [user_id, address_id],
  );
  if (result.rows.length === 0) {
    return null;
  }
  return result.rows[0];
};

export {
  createAddress,
  setDefaultAddress,
  getAllAddress,
  getAddressById,
  updateAddress,
  deleteAddress,
};
