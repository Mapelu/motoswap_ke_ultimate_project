
CREATE DATABASE motoswap;

USE motoswap;

CREATE TABLE users(
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(100),
email VARCHAR(100),
password VARCHAR(255),
role VARCHAR(20)
);

CREATE TABLE cars(
id INT AUTO_INCREMENT PRIMARY KEY,
title VARCHAR(150),
brand VARCHAR(100),
price DECIMAL(10,2),
description TEXT,
status VARCHAR(20) DEFAULT 'approved'
);

CREATE TABLE reviews(
id INT AUTO_INCREMENT PRIMARY KEY,
user_id INT,
car_id INT,
review TEXT,
rating INT
);
