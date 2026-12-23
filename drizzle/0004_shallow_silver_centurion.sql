CREATE TABLE "heroes" (
	"id" serial PRIMARY KEY NOT NULL,
	"image" varchar(500) NOT NULL,
	"title" varchar(255) NOT NULL,
	"short_description" text NOT NULL,
	"highlight_text" varchar(255) NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"is_deleted" boolean DEFAULT false NOT NULL
);
