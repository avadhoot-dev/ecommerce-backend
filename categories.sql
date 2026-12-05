CREATE TABLE categories (
    id INTEGER PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
	UNIQUE(name),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO categories (id, name, description)
VALUES
(1, 'Electronics', 'Electronic devices and gadgets'),
(2, 'Accessories', 'Computer and mobile accessories'),
(3, 'Clothing', 'Clothes and fashion products');

select * from categories; 