CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
	description TEXT NULL,
	price DECIMAL(10,2) NOT NULL,
	stock INTEGER DEFAULT 0,
	created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

insert into products (id, name, description, price, stock) values (2, 'Mechanical Keyboard', 'RGB keyboard', 1499.00, 15);

insert into products (id, name, description, price, stock) values (1, 'Wireless Mouse', 'Bluetooth mouse', 799.00, 25);

select * from products