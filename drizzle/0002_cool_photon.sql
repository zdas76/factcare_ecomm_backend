CREATE TYPE "public"."product_status" AS ENUM('published', 'unpublished', 'draft');--> statement-breakpoint
CREATE TYPE "public"."product_stock" AS ENUM('in_stock', 'out_of_stock', 'upcoming');--> statement-breakpoint
CREATE TYPE "public"."product_type" AS ENUM('simple', 'variable');