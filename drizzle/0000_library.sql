CREATE TABLE courses (
  id TEXT PRIMARY KEY NOT NULL,
  owner TEXT NOT NULL,
  revision INTEGER NOT NULL DEFAULT 1,
  updated INTEGER NOT NULL,
  details TEXT NOT NULL,
  photo_set TEXT NOT NULL,
  slots TEXT NOT NULL,
  share_token TEXT UNIQUE
);
--> statement-breakpoint
CREATE INDEX courses_by_owner ON courses(owner, updated DESC);
--> statement-breakpoint
CREATE TABLE bookmarks (
  owner TEXT NOT NULL,
  course TEXT NOT NULL,
  created INTEGER NOT NULL,
  PRIMARY KEY (owner, course)
);
--> statement-breakpoint
CREATE TRIGGER remove_course_bookmark AFTER DELETE ON courses
BEGIN
  DELETE FROM bookmarks WHERE owner = OLD.owner AND course = OLD.id;
END;
