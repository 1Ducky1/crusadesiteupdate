CREATE TABLE `admin_emails` (
	`id` int AUTO_INCREMENT NOT NULL,
	`email` varchar(320) NOT NULL,
	`is_active` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `admin_emails_id` PRIMARY KEY(`id`),
	CONSTRAINT `admin_emails_email_unique` UNIQUE(`email`)
);
--> statement-breakpoint
CREATE TABLE `email_login_tokens` (
	`id` int AUTO_INCREMENT NOT NULL,
	`email` varchar(320) NOT NULL,
	`token` varchar(255) NOT NULL,
	`expires_at` timestamp NOT NULL,
	`used_at` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `email_login_tokens_id` PRIMARY KEY(`id`),
	CONSTRAINT `email_login_tokens_token_unique` UNIQUE(`token`)
);
