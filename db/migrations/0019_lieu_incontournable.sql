CREATE TABLE "lieu_incontournable" (
	"lieu_id" bigint PRIMARY KEY NOT NULL,
	"rang" smallint NOT NULL,
	"maj" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "lieu_incontournable_rang_unique" UNIQUE("rang"),
	CONSTRAINT "lieu_incontournable_rang_check" CHECK ("lieu_incontournable"."rang" > 0)
);
--> statement-breakpoint
ALTER TABLE "lieu_incontournable" ADD CONSTRAINT "lieu_incontournable_lieu_id_lieu_id_fk" FOREIGN KEY ("lieu_id") REFERENCES "public"."lieu"("id") ON DELETE cascade ON UPDATE no action;