ALTER TABLE courses ADD COLUMN sharing TEXT;
--> statement-breakpoint
CREATE TABLE dt_records (
 owner TEXT NOT NULL, kind TEXT NOT NULL, id TEXT NOT NULL, body TEXT NOT NULL,
 updated INTEGER NOT NULL, PRIMARY KEY(owner,kind,id)
);
--> statement-breakpoint
CREATE INDEX dt_category ON dt_records(kind,updated);
--> statement-breakpoint
CREATE TABLE dt_counters (
 bucket TEXT NOT NULL, name TEXT NOT NULL, n INTEGER NOT NULL,
 PRIMARY KEY(bucket,name)
);
--> statement-breakpoint
CREATE TABLE dt_cleanup (photo_set TEXT PRIMARY KEY NOT NULL, slots TEXT NOT NULL);
