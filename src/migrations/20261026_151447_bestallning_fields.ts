import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "submissions" ADD COLUMN "location" varchar;
  ALTER TABLE "submissions" ADD COLUMN "wood_preference_id" integer;
  ALTER TABLE "submissions" ADD COLUMN "own_tree_has_tree" boolean;
  ALTER TABLE "submissions" ADD COLUMN "own_tree_location" varchar;
  ALTER TABLE "submissions" ADD COLUMN "own_tree_species" varchar;
  ALTER TABLE "submissions" ADD CONSTRAINT "submissions_wood_preference_id_wood_types_id_fk" FOREIGN KEY ("wood_preference_id") REFERENCES "public"."wood_types"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "submissions_wood_preference_idx" ON "submissions" USING btree ("wood_preference_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "submissions" DROP CONSTRAINT "submissions_wood_preference_id_wood_types_id_fk";
  
  DROP INDEX "submissions_wood_preference_idx";
  ALTER TABLE "submissions" DROP COLUMN "location";
  ALTER TABLE "submissions" DROP COLUMN "wood_preference_id";
  ALTER TABLE "submissions" DROP COLUMN "own_tree_has_tree";
  ALTER TABLE "submissions" DROP COLUMN "own_tree_location";
  ALTER TABLE "submissions" DROP COLUMN "own_tree_species";`)
}
