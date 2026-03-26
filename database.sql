-- ==========================================================
-- Database Structure for Food Plaza Restaurant Website
-- ==========================================================

-- Create the database if it doesn't exist
CREATE DATABASE IF NOT EXISTS food_plaza;

-- Select the database for use
USE food_plaza;

-- Create the contacts table
CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
