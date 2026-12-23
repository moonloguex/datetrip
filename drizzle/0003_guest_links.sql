CREATE TABLE guest_links (
 share_token TEXT PRIMARY KEY NOT NULL,
 manager TEXT NOT NULL,
 local_id TEXT NOT NULL,
 details TEXT NOT NULL,
 photo_set TEXT NOT NULL,
 slots TEXT NOT NULL,
 notes INTEGER NOT NULL,
 expires INTEGER NOT NULL,
 UNIQUE(manager, local_id)
);
--> statement-breakpoint
CREATE INDEX guest_expiry ON guest_links(expires);
--> statement-breakpoint
CREATE TRIGGER guest_photo_cleanup AFTER DELETE ON guest_links
WHEN OLD.slots != '[]'
BEGIN
 INSERT OR IGNORE INTO dt_cleanup(photo_set,slots) VALUES (OLD.photo_set,OLD.slots);
END;
