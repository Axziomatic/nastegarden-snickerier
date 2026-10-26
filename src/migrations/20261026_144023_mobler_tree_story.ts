import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects" ADD COLUMN "_order" varchar;
  ALTER TABLE "projects" ADD COLUMN "tree_story_location" varchar;
  ALTER TABLE "projects" ADD COLUMN "tree_story_age" varchar;
  ALTER TABLE "projects" ADD COLUMN "tree_story_reason" varchar;
  ALTER TABLE "projects" ADD COLUMN "tree_story_story" varchar;
  ALTER TABLE "_projects_v" ADD COLUMN "version__order" varchar;
  ALTER TABLE "_projects_v" ADD COLUMN "version_tree_story_location" varchar;
  ALTER TABLE "_projects_v" ADD COLUMN "version_tree_story_age" varchar;
  ALTER TABLE "_projects_v" ADD COLUMN "version_tree_story_reason" varchar;
  ALTER TABLE "_projects_v" ADD COLUMN "version_tree_story_story" varchar;
  CREATE INDEX "projects__order_idx" ON "projects" USING btree ("_order");
  CREATE INDEX "_projects_v_version_version__order_idx" ON "_projects_v" USING btree ("version__order");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "projects__order_idx";
  DROP INDEX "_projects_v_version_version__order_idx";
  ALTER TABLE "projects" DROP COLUMN "_order";
  ALTER TABLE "projects" DROP COLUMN "tree_story_location";
  ALTER TABLE "projects" DROP COLUMN "tree_story_age";
  ALTER TABLE "projects" DROP COLUMN "tree_story_reason";
  ALTER TABLE "projects" DROP COLUMN "tree_story_story";
  ALTER TABLE "_projects_v" DROP COLUMN "version__order";
  ALTER TABLE "_projects_v" DROP COLUMN "version_tree_story_location";
  ALTER TABLE "_projects_v" DROP COLUMN "version_tree_story_age";
  ALTER TABLE "_projects_v" DROP COLUMN "version_tree_story_reason";
  ALTER TABLE "_projects_v" DROP COLUMN "version_tree_story_story";`)
}
