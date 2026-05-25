CREATE TABLE `matches` (
	`id` int AUTO_INCREMENT NOT NULL,
	`stage` int NOT NULL,
	`match_number` int NOT NULL,
	`team1_id` int,
	`team2_id` int,
	`winner_id` int,
	`team1_score` int DEFAULT 0,
	`team2_score` int DEFAULT 0,
	`status` enum('pending','in_progress','completed') NOT NULL DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `matches_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `standings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`team_id` int NOT NULL,
	`stage` int NOT NULL,
	`wins` int NOT NULL DEFAULT 0,
	`losses` int NOT NULL DEFAULT 0,
	`points_for` int NOT NULL DEFAULT 0,
	`points_against` int NOT NULL DEFAULT 0,
	`rank` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `standings_id` PRIMARY KEY(`id`),
	CONSTRAINT `standings_team_id_unique` UNIQUE(`team_id`)
);
