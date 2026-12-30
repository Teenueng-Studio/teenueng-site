#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

const dbName = "huuk-site-db";

function execute(fileOrCommand, isCommand = false) {
	const args = ["wrangler", "d1", "execute", dbName, "--local", "--yes"];
	if (isCommand) args.push("--command", fileOrCommand);
	else args.push("--file", fileOrCommand);
	const result = spawnSync("bunx", args, { encoding: "utf8" });
	const output = `${result.stdout ?? ""}${result.stderr ?? ""}`;
	if (result.status !== 0) {
		if (/duplicate column name|already exists|no such column|no such table/i.test(output) && isCommand) {
			console.log(`  already applied: ${isCommand ? "command" : fileOrCommand}`);
			return;
		}
		console.error(output);
		process.exit(result.status ?? 1);
	}
}

console.log("Applying local RUUM booking migrations to", dbName);
for (const file of ["migrations/0001_ruum_bookings.sql", "migrations/0002_ruum_security_events.sql"]) {
	console.log("→", file);
	execute(file);
}

console.log("→ rename booking columns if the exhibition schema is still present");
execute(
	`ALTER TABLE ruum_bookings RENAME COLUMN exhibition_id TO workshop_id;`,
	true,
);
execute(
	`ALTER TABLE ruum_bookings RENAME COLUMN exhibition_title TO workshop_title;`,
	true,
);

console.log("→ migrations/0007_ruum_sessions.sql");
execute("migrations/0007_ruum_sessions.sql");

console.log("CMS workshop rows: apply migrations/0006_ruum_workshops.sql after first boot if exhibition columns still exist.");

if (!existsSync(".dev.vars")) {
	console.log("No .dev.vars file. Copy .dev.vars.example before local admin or email tests.");
}

console.log("Local D1 setup complete.");
console.log("Seed marketing content with: bunx emdash seed seed/seed.json --database <local d1 sqlite> --skip-media");
console.log("Workshop CMS tables are created by EmDash on first boot.");
console.log("Apply migrations/0006_ruum_workshops.sql after that if CMS workshop rows are required.");
