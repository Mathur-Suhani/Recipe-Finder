-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 23, 2025 at 01:44 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `recipe_book`
CREATE DATABASE recipe_book;
--

-- --------------------------------------------------------

--
-- Table structure for table `desserts`
--

CREATE TABLE `desserts` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `image` varchar(512) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `ingredients` text DEFAULT NULL,
  `directions` text DEFAULT NULL,
  `category` varchar(100) DEFAULT 'Dessert',
  `prep_time` varchar(50) DEFAULT NULL,
  `cook_time` varchar(50) DEFAULT NULL,
  `additional_time` varchar(50) DEFAULT NULL,
  `total_time` varchar(50) DEFAULT NULL,
  `servings` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `desserts`
--

INSERT INTO `desserts` (`id`, `name`, `image`, `description`, `ingredients`, `directions`, `category`, `prep_time`, `cook_time`, `additional_time`, `total_time`, `servings`) VALUES
(2, 'Choco Lava Cake', 'assets/images/recipe_1762361623_690b8117245b4.jpg', 'A rich individual chocolate cake with a warm, gooey molten center — quick to make and elegant to serve with ice cream.', '100 g dark chocolate (70% cocoa), chopped\n\n60 g unsalted butter + extra for greasing\n\n2 tbsp powdered (confectioners’) sugar\n\n2 large eggs\n\n1 egg yolk (extra)\n\n30 g (¼ cup) all-purpose flour\n\n½ tsp vanilla extract\n\nPinch of salt\n\nOptional for serving: vanilla ice cream, cocoa powder or powdered sugar for dusting', 'Preheat oven to 200°C (400°F). Grease two 6–8 oz ramekins with butter and dust with cocoa or flour; tap out excess.\r\n\r\nIn a heatproof bowl set over barely simmering water (double-boiler) or in short bursts in microwave, melt the chocolate and butter together until smooth. Stir and let cool 2 minutes.\r\n\r\nIn a separate bowl whisk the eggs, extra egg yolk and powdered sugar until slightly thickened. Add vanilla and a pinch of salt.\r\n\r\nFold the melted chocolate mixture into the egg mixture until combined. Sift in the flour and fold gently until just mixed (do not overmix).\r\n\r\nDivide batter between ramekins. Place ramekins on a baking tray and bake 10–12 minutes — edges should be set but center still soft.\r\n\r\nRemove from oven, let sit 1 minute, then run a knife around edge and invert onto plates. Serve immediately with vanilla ice cream and dusting of powdered sugar.', 'Dessert', '10 mins', '12 mins', '5 mins', '27 mins', 2),
(3, 'Strawberry No-Bake Cheesecake', 'assets/images/recipe_1762362528_690b84a04d074.jpg', 'Creamy no-bake cheesecake with a crunchy biscuit base and a bright strawberry topping — fridge-set, light and fruity.', 'Crust: 200 g digestive biscuits (or graham crackers), crushed (~1 ¾ cups crumbs)\n\n80 g unsalted butter, melted (≈6 tbsp)\n\nFilling: 400 g (14 oz) cream cheese, room temperature\n\n100 g powdered sugar (¾ cup)\n\n1 tsp vanilla extract\n\n250 ml (1 cup) heavy whipping cream, cold\n\nStrawberry topping: 250 g fresh strawberries, hulled and mashed (≈1 ½ cups)\n\n2–3 tbsp sugar (for strawberry puree)\n\nOptional: 1 tbsp lemon juice', 'In a bowl combine crushed biscuits and melted butter; mix until crumbs are evenly moistened. Press mixture into the base of a 7–8 inch springform pan (or individual serving glasses). Chill in fridge for 15–20 minutes to set.\r\n\r\nIn a large bowl beat cream cheese and powdered sugar until smooth and lump-free. Mix in vanilla.\r\n\r\nWhip the cold heavy cream to soft peaks, then fold whipped cream into the cream-cheese mixture gently until uniform and light.\r\n\r\nSpread the filling over the chilled crust and smooth the top.\r\n\r\nFor the topping, mash strawberries with sugar (and lemon juice if using) until saucy. Let sit 5–10 minutes to release juices. Spread strawberry puree over the cheesecake.\r\n\r\nRefrigerate at least 4 hours (preferably overnight) until fully set. Release from pan, slice and serve chilled.', 'Dessert', '20 mins', '0 min', '4 hrs', '4 hrs 20 mins', 6),
(4, 'Soft & Chewy Chocolate Chip Cookies', 'assets/images/recipe_1762362634_690b850a6c29c.jpg', 'Classic soft, chewy cookies loaded with chocolate chips — golden at the edges and tender inside.', '226 g (1 cup) unsalted butter, softened\n\n165 g (¾ cup) packed brown sugar\n\n100 g (½ cup) granulated sugar\n\n2 large eggs\n\n1 tsp vanilla extract\n\n260 g (2 cups) all-purpose flour\n\n1 tsp baking soda\n\n½ tsp salt\n\n270 g (1 ½ cups) semi-sweet chocolate chips', 'Preheat oven to 180°C (350°F). Line baking sheets with parchment paper.\r\n\r\nIn a large bowl cream together softened butter, brown sugar and granulated sugar until light and fluffy (2–3 minutes).\r\n\r\nAdd eggs one at a time, mixing well after each addition, then stir in vanilla.\r\n\r\nIn another bowl whisk together flour, baking soda and salt. Gradually add dry ingredients to wet, mixing until just combined. Fold in chocolate chips.\r\n\r\nDrop rounded tablespoons of dough (or 1.5 tbsp) onto prepared baking sheets, spacing ~2 inches apart.\r\n\r\nBake 10–12 minutes until edges are golden and centers still look slightly soft. Remove from oven and let cookies cool on tray 5–10 minutes, then transfer to a wire rack to finish cooling.', 'Dessert', '15 mins', '10 mins', '12 mins', '37 mins', 12),
(5, 'Mango Mousse', 'assets/images/recipe_1762362730_690b856a06d6e.jpg', 'Light, airy mango mousse made from ripe mangoes and whipped cream — fruity and refreshing, perfect for warm days.', '400 g ripe mango pulp (about 2 large mangoes) — pureed (~1.5 cups)\n\n3 tbsp granulated sugar (adjust to mango sweetness)\n\n1 cup (240 ml) heavy whipping cream, cold\n\n1 tsp lemon juice (optional, brightens flavour)\n\n1 tsp powdered gelatin + 2 tbsp water (optional, for firmer set)\n\nMango cubes and mint leaves for garnish (optional)', 'If using gelatin: sprinkle gelatin over 2 tbsp cold water; let bloom 5 minutes then gently warm (microwave 5–10s or over very low heat) until dissolved. Cool slightly.\r\n\r\nIn a blender combine mango pulp, sugar and lemon juice; blitz until smooth. Taste and adjust sugar. If using gelatin, mix it into the mango puree now. Chill the puree slightly if still warm.\r\n\r\nWhip the cold heavy cream to soft peaks. Gently fold whipped cream into the mango puree in 2–3 additions until homogeneous and airy.\r\n\r\nSpoon mousse into serving glasses or bowls. Chill at least 2–3 hours to set (longer if gelatin used). Garnish with mango cubes and mint before serving.', 'Dessert', '15 mins', '0 min', '3 hrs', '3 hrs 15 mins', 4);

-- --------------------------------------------------------

--
-- Table structure for table `fast_foods`
--

CREATE TABLE `fast_foods` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `image` varchar(512) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `ingredients` text DEFAULT NULL,
  `directions` text DEFAULT NULL,
  `category` varchar(100) DEFAULT 'Fast Food',
  `prep_time` varchar(50) DEFAULT NULL,
  `cook_time` varchar(50) DEFAULT NULL,
  `additional_time` varchar(50) DEFAULT NULL,
  `total_time` varchar(50) DEFAULT NULL,
  `servings` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `fast_foods`
--

INSERT INTO `fast_foods` (`id`, `name`, `image`, `description`, `ingredients`, `directions`, `category`, `prep_time`, `cook_time`, `additional_time`, `total_time`, `servings`) VALUES
(2, 'Veg Cheese Burger', 'assets/images/recipe_1762364669_690b8cfde1709.webp', 'A crispy vegetable patty layered with melting cheese, lettuce, and sauce inside a toasted bun — a delicious homemade burger.', '2 burger buns\n\n2 cheese slices\n\n2 boiled potatoes\n\n1/4 cup boiled peas\n\n1/4 cup grated carrots\n\n2 tbsp breadcrumbs\n\n1 tsp salt\n\n1/2 tsp black pepper\n\n1 tbsp oil for shallow fry\n\n2 tbsp mayonnaise\n\n2 lettuce leaves', 'Mash potatoes, peas, and carrots together.\r\n\r\nAdd salt, pepper, and breadcrumbs to form a patty mixture.\r\n\r\nShape into round patties and shallow fry until golden.\r\n\r\nToast burger buns lightly.\r\n\r\nSpread mayonnaise on buns, place lettuce, patty, cheese slice, and top bun.\r\n\r\nServe warm with ketchup or fries.', 'Fast Food ', '15 mins', '15 mins', '5 mins', '35 mins', 2),
(3, 'Chicken Wrap', 'assets/images/recipe_1762364739_690b8d43f359c.jpg', 'A spicy and tangy chicken wrap filled with sautéed vegetables and sauces, perfect for a quick and tasty meal.', '150g boneless chicken breast (sliced)\n\n1 tbsp oil\n\n1/2 tsp salt\n\n1/2 tsp black pepper\n\n1/2 tsp red chili flakes\n\n2 whole wheat tortillas\n\n1/4 cup sliced onions\n\n1/4 cup sliced capsicum\n\n2 tbsp mayonnaise\n\n1 tbsp ketchup', 'Heat oil and sauté chicken with salt, pepper, and chili flakes until cooked.\r\n\r\nIn a separate pan, lightly cook onions and capsicum.\r\n\r\nMix mayonnaise and ketchup in a bowl for dressing.\r\n\r\nPlace chicken, veggies, and sauce on each tortilla.\r\n\r\nRoll tightly and toast on a pan for 2 minutes per side.\r\n\r\nServe hot with a dip of your choice.', 'Fast Food ', '10 mins', '15 mins', '5 mins', '30 mins', 2),
(4, 'Paneer Tikka Sandwich', 'assets/images/recipe_1762364858_690b8dba67af2.jpeg', 'Grilled sandwich filled with marinated paneer cubes, spicy sauce, and fresh veggies — a flavorful veg snack.', '200g paneer (cubed)\n\n2 tbsp yogurt\n\n1/2 tsp red chili powder\n\n1/2 tsp garam masala\n\n1/4 tsp salt\n\n1/2 cup sliced onions and capsicum\n\n4 bread slices\n\n1 tbsp butter', 'Mix yogurt, chili powder, garam masala, and salt to make a marinade.\r\n\r\nCoat paneer cubes and marinate for 10 minutes.\r\n\r\nCook paneer and veggies on a pan for 5 minutes.\r\n\r\nSpread butter on bread, fill with the mixture, and grill until golden.\r\n\r\nServe with mint chutney.', 'Fast Food ', '10 mins', '10 mins', '10 mins', '30 mins', 2),
(5, 'Chicken Popcorn', 'assets/images/recipe_1762364933_690b8e05233f7.jpg', 'Crispy bite-sized chicken chunks coated in spiced batter — a fun fast-food snack loved by all.', '200g boneless chicken (cut into cubes)\n\n1/2 cup flour\n\n1/4 cup cornflour\n\n1 egg (beaten)\n\n1 tsp salt\n\n1/2 tsp chili powder\n\nOil for deep frying', 'Mix flour, cornflour, salt, and chili powder in a bowl.\r\n\r\nDip chicken cubes in beaten egg, then coat in flour mixture.\r\n\r\nDeep fry until golden brown and crisp.\r\n\r\nDrain on paper towels and serve with mayonnaise or ketchup.', 'Fast Food ', '10 mins', '15 mins', '5 mins', '30 mins', 3);

-- --------------------------------------------------------

--
-- Table structure for table `meals`
--

CREATE TABLE `meals` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `image` varchar(512) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `ingredients` text DEFAULT NULL,
  `directions` text DEFAULT NULL,
  `category` varchar(100) DEFAULT 'Meal',
  `prep_time` varchar(50) DEFAULT NULL,
  `cook_time` varchar(50) DEFAULT NULL,
  `additional_time` varchar(50) DEFAULT NULL,
  `total_time` varchar(50) DEFAULT NULL,
  `servings` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `meals`
--

INSERT INTO `meals` (`id`, `name`, `image`, `description`, `ingredients`, `directions`, `category`, `prep_time`, `cook_time`, `additional_time`, `total_time`, `servings`) VALUES
(2, 'Veg Fried Rice', 'assets/images/recipe_1762365306_690b8f7a55230.jpg', 'A flavorful Indo-Chinese style rice dish loaded with vegetables, soy sauce, and a hint of garlic.', '2 cups cooked rice (cooled)\n\n1/4 cup chopped carrots\n\n1/4 cup beans\n\n1/4 cup capsicum\n\n1 tbsp soy sauce\n\n1 tbsp oil\n\n1/2 tsp salt\n\n1/4 tsp black pepper', 'Heat oil in a wok and sauté all vegetables for 2–3 minutes.\r\n\r\nAdd rice, soy sauce, salt, and pepper.\r\n\r\nStir-fry for another 3–4 minutes on high flame.\r\n\r\nServe hot with manchurian or curry.', 'Meals', '10 mins', '10 mins', '5 mins', '25 mins', 2),
(3, 'Butter Chicken', 'assets/images/recipe_1762365558_690b9076afd62.webp', 'A rich and creamy North Indian curry with tender chicken pieces simmered in buttery tomato gravy.', '300g boneless chicken\n\n2 tbsp butter\n\n1 onion (finely chopped)\n\n1/2 cup tomato puree\n\n1/4 cup cream\n\n1/2 tsp garam masala\n\n1/2 tsp chili powder\n\nSalt to taste', 'Cook chicken with a little butter until slightly brown.\r\n\r\nIn another pan, sauté onions in butter.\r\n\r\nAdd tomato puree, chili powder, salt, and garam masala.\r\n\r\nStir for 5 minutes, add cooked chicken, and simmer for 10 minutes.\r\n\r\nAdd cream and mix well.\r\n\r\nServe with naan or rice.', 'Meals', '15 mins', '25 mins', '5 mins', '45 mins', 3),
(4, 'Paneer Butter Masala', 'assets/images/recipe_1762365636_690b90c42923c.jpg', 'Soft paneer cubes in a buttery tomato gravy with rich cream — a perfect vegetarian main course dish.', '200g paneer (cubed)\n\n2 tbsp butter\n\n1 onion (finely chopped)\n\n1/2 cup tomato puree\n\n1/4 cup cream\n\n1/2 tsp garam masala\n\nSalt to taste', 'Melt butter and sauté onions until soft.\r\n\r\nAdd tomato puree, salt, and garam masala.\r\n\r\nSimmer for 5 minutes.\r\n\r\nAdd paneer cubes and cook for 5–7 minutes.\r\n\r\nPour in cream and stir gently.\r\n\r\nServe hot with chapati or rice.', 'Meals', '15 mins', '20 mins', '5 mins', '40 mins', 3),
(5, 'Egg Curry', 'assets/images/recipe_1762365753_690b913976f32.webp', 'Hard-boiled eggs cooked in a spicy onion-tomato gravy — a quick and filling non-veg meal option.', '4 boiled eggs\n\n1 onion (chopped)\n\n1 tomato (chopped)\n\n1 tsp ginger-garlic paste\n\n1/2 tsp chili powder\n\n1/4 tsp turmeric\n\nSalt to taste', 'Heat oil in a pan and sauté onions until golden.\r\n\r\nAdd tomatoes, ginger-garlic paste, chili powder, turmeric, and salt.\r\n\r\nCook until the masala thickens.\r\n\r\nAdd 1/2 cup water and stir.\r\n\r\nAdd boiled eggs and simmer for 5 minutes.\r\n\r\nServe hot with rice or roti.', 'Meals', '10 mins', '20 mins', '5 mins', '35 mins', 2);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(120) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password_hash`, `created_at`) VALUES
(1, 'Demo User', 'demo@example.com', '$2y$10$y7T8mQG0q2mB2r4R4oJ8Oe9o2aYwX6e8s8kqg0tHkU8m8c9t0Q9yW', '2025-11-03 17:33:55'),
(2, 'User', 'user@gmail.com', '$2y$10$rY2c0996ZCpcFjn9IjgLPeFt4jWwu9ucvZQEFsEzw5gwHjfRpXHXm', '2025-11-03 20:13:40'),
(3, 'Test', 'user2025@gmail.com', '$2y$10$saCAMViJ809s.FjQn5eSGOrpaL.3RTOVCLZGCaRu27DUamfvtBlQm', '2025-11-03 20:21:44');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `desserts`
--
ALTER TABLE `desserts`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `fast_foods`
--
ALTER TABLE `fast_foods`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `meals`
--
ALTER TABLE `meals`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `desserts`
--
ALTER TABLE `desserts`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `fast_foods`
--
ALTER TABLE `fast_foods`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `meals`
--
ALTER TABLE `meals`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
