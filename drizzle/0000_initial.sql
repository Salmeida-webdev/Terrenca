CREATE TABLE sessions (token_hash TEXT PRIMARY KEY, workspace TEXT NOT NULL, tenant TEXT NOT NULL, role TEXT NOT NULL, expires INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE records (workspace TEXT NOT NULL, tenant TEXT NOT NULL, kind TEXT NOT NULL, id TEXT NOT NULL, status TEXT NOT NULL DEFAULT '', assigned TEXT NOT NULL DEFAULT '', owner TEXT NOT NULL DEFAULT '', client TEXT NOT NULL DEFAULT '', parent TEXT NOT NULL DEFAULT '', data TEXT NOT NULL, updated TEXT NOT NULL, PRIMARY KEY(workspace,tenant,kind,id));
--> statement-breakpoint
CREATE INDEX records_lookup ON records(workspace,tenant,kind,status);
--> statement-breakpoint
CREATE INDEX records_assignment ON records(workspace,tenant,kind,assigned);
--> statement-breakpoint
CREATE TABLE reservations (workspace TEXT NOT NULL, tenant TEXT NOT NULL, property TEXT NOT NULL, id TEXT NOT NULL, expires INTEGER NOT NULL, PRIMARY KEY(workspace,tenant,property));
--> statement-breakpoint
CREATE TABLE rate_limits (key TEXT PRIMARY KEY, count INTEGER NOT NULL, expires INTEGER NOT NULL);
