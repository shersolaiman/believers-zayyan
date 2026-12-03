CREATE TABLE `orders` (
	`id` int AUTO_INCREMENT NOT NULL,
	`orderNo` varchar(32) NOT NULL,
	`customerName` varchar(200) NOT NULL,
	`phone` varchar(30) NOT NULL,
	`address` text NOT NULL,
	`district` varchar(120) NOT NULL,
	`shippingZone` enum('dhaka','outside') NOT NULL,
	`note` text,
	`subtotal` int NOT NULL,
	`deliveryCharge` int NOT NULL,
	`total` int NOT NULL,
	`status` enum('new','confirmed','processing','shipped','delivered','cancelled') NOT NULL DEFAULT 'new',
	`items` json NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `orders_id` PRIMARY KEY(`id`),
	CONSTRAINT `orders_orderNo_unique` UNIQUE(`orderNo`)
);
--> statement-breakpoint
CREATE TABLE `products` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sku` varchar(32) NOT NULL,
	`name` varchar(255) NOT NULL,
	`nameEn` varchar(255) NOT NULL,
	`price` int NOT NULL,
	`compareAt` int NOT NULL,
	`stock` int NOT NULL DEFAULT 0,
	`imageUrl` text NOT NULL,
	`description` text NOT NULL,
	`category` varchar(120) NOT NULL DEFAULT 'Calligraphy Shawl',
	`isActive` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `products_id` PRIMARY KEY(`id`),
	CONSTRAINT `products_sku_unique` UNIQUE(`sku`)
);
--> statement-breakpoint
CREATE TABLE `store_settings` (
	`id` int NOT NULL,
	`brandName` varchar(160) NOT NULL DEFAULT 'Believers Zayyan',
	`phone` varchar(30) NOT NULL DEFAULT '',
	`dhakaShipping` int NOT NULL DEFAULT 80,
	`outsideShipping` int NOT NULL DEFAULT 130,
	`lowStockThreshold` int NOT NULL DEFAULT 5,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `store_settings_id` PRIMARY KEY(`id`)
);
