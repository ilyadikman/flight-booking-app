CREATE TABLE IF NOT EXISTS flights (
    id SERIAL PRIMARY KEY,
    destination VARCHAR(100) NOT NULL,
    departure_time TIMESTAMP NOT NULL,
    price DECIMAL(10, 2) NOT NULL
);

INSERT INTO flights (destination, departure_time, price) VALUES 
('London', '2024-12-01 10:00:00', 450.00),
('Paris', '2024-12-10 09:30:00', 320.00);