CREATE TABLE `careerProfiles` (
	`userId` int NOT NULL,
	`state` text NOT NULL,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `careerProfiles_userId` PRIMARY KEY(`userId`)
);
--> statement-breakpoint
ALTER TABLE `careerProfiles` ADD CONSTRAINT `careerProfiles_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;