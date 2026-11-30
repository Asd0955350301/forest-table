CREATE TABLE `visitor_sessions` (
	`token` text PRIMARY KEY NOT NULL,
	`user` text NOT NULL,
	`expires` text NOT NULL
);
