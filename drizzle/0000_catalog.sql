DO $$ BEGIN
  CREATE TYPE "product_status" AS ENUM ('draft', 'published', 'archived');
EXCEPTION WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "users" ("id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL, "slug" text NOT NULL UNIQUE, "display_name" text NOT NULL, "role" text NOT NULL, "created_at" timestamp with time zone DEFAULT now() NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "categories" ("id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL, "slug" text NOT NULL UNIQUE, "name" text NOT NULL, "description" text NOT NULL, "created_at" timestamp with time zone DEFAULT now() NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "products" ("id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL, "category_id" uuid NOT NULL REFERENCES "categories"("id"), "slug" text NOT NULL UNIQUE, "name" text NOT NULL, "description" text NOT NULL, "price_amount" integer NOT NULL CHECK ("price_amount" >= 0), "currency" text DEFAULT 'USD' NOT NULL CHECK ("currency" = 'USD'), "status" "product_status" DEFAULT 'draft' NOT NULL, "created_at" timestamp with time zone DEFAULT now() NOT NULL, "updated_at" timestamp with time zone DEFAULT now() NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "product_images" ("id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL, "product_id" uuid NOT NULL REFERENCES "products"("id") ON DELETE cascade, "path" text NOT NULL, "alt" text NOT NULL, "width" integer NOT NULL CHECK ("width" > 0), "height" integer NOT NULL CHECK ("height" > 0), "sort_order" integer NOT NULL CHECK ("sort_order" >= 0), UNIQUE("product_id", "sort_order"));
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "inventory_items" ("id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL, "product_id" uuid NOT NULL REFERENCES "products"("id") ON DELETE cascade UNIQUE, "available_quantity" integer NOT NULL CHECK ("available_quantity" >= 0), "reserved_quantity" integer DEFAULT 0 NOT NULL CHECK ("reserved_quantity" >= 0), "low_stock_threshold" integer DEFAULT 5 NOT NULL CHECK ("low_stock_threshold" >= 0), "updated_at" timestamp with time zone DEFAULT now() NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "reviews" ("id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL, "product_id" uuid NOT NULL REFERENCES "products"("id") ON DELETE cascade, "user_id" uuid NOT NULL REFERENCES "users"("id"), "rating" integer NOT NULL CHECK ("rating" BETWEEN 1 AND 5), "body" text NOT NULL, "created_at" timestamp with time zone DEFAULT now() NOT NULL, UNIQUE("product_id", "user_id"));
