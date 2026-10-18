CREATE TABLE "runtime_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"kind" text NOT NULL,
	"route" text,
	"request_id" text,
	"duration_ms" integer,
	"status" integer,
	"metadata" text DEFAULT '{}' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	CONSTRAINT "runtime_events_duration_non_negative" CHECK ("runtime_events"."duration_ms" IS NULL OR "runtime_events"."duration_ms" >= 0),
	CONSTRAINT "runtime_events_status_range" CHECK ("runtime_events"."status" IS NULL OR "runtime_events"."status" BETWEEN 100 AND 599)
);
--> statement-breakpoint
CREATE INDEX "runtime_events_request_id_idx" ON "runtime_events" USING btree ("request_id");
--> statement-breakpoint
CREATE INDEX "runtime_events_created_at_idx" ON "runtime_events" USING btree ("created_at");
