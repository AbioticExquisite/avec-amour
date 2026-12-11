-- What products cost less than $20?
SELECT `price` FROM `products`
WHERE `price` < 19.99;

-- What's in one category? Use the id you wrote down
SELECT * FROM `categories`
LIMIT 1;

-- What are all the products, A to Z?
SELECT `name` FROM `products`
ORDER BY `name`;

-- What are your three cheapest products?
SELECT `price` FROM `products`
ORDER BY `price`
LIMIT 3;

-- What is the most expensive product in one category?
SELECT * FROM `products`
ORDER BY `price` DESC
LIMIT 1;


-- Done early?
-- Look up LIKE. Find every product whose name starts with S.
SELECT `name` FROM `products`
WHERE `name` LIKE 'C%';