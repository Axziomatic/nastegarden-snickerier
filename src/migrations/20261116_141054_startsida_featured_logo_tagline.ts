import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages" ADD COLUMN "hero_logo_id" integer;
  ALTER TABLE "pages" ADD COLUMN "featured_eyebrow" varchar;
  ALTER TABLE "pages" ADD COLUMN "featured_heading" varchar;
  ALTER TABLE "pages_rels" ADD COLUMN "projects_id" integer;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_logo_id" integer;
  ALTER TABLE "_pages_v" ADD COLUMN "version_featured_eyebrow" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_featured_heading" varchar;
  ALTER TABLE "_pages_v_rels" ADD COLUMN "projects_id" integer;
  ALTER TABLE "settings" ADD COLUMN "tagline" varchar DEFAULT 'Handbyggda möbler i massivt trä.';
  ALTER TABLE "pages" ADD CONSTRAINT "pages_hero_logo_id_media_id_fk" FOREIGN KEY ("hero_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_hero_logo_id_media_id_fk" FOREIGN KEY ("version_hero_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_hero_hero_logo_idx" ON "pages" USING btree ("hero_logo_id");
  CREATE INDEX "pages_rels_projects_id_idx" ON "pages_rels" USING btree ("projects_id");
  CREATE INDEX "_pages_v_version_hero_version_hero_logo_idx" ON "_pages_v" USING btree ("version_hero_logo_id");
  CREATE INDEX "_pages_v_rels_projects_id_idx" ON "_pages_v_rels" USING btree ("projects_id");

  -- Handskrivet: dagens "Visa på startsidan"-kryss flyttas till Sidor → Startsida → Utvalda arbeten
  -- (publicerade möbler, högst tre, i samma ordning som tidigare). Både den publicerade sidan
  -- och den senaste versionen (den som öppnas i admin) får urvalet.
  INSERT INTO "pages_rels" ("order", "parent_id", "path", "projects_id")
  SELECT ROW_NUMBER() OVER (ORDER BY f."_order", f."id"), p."id", 'featured.projects', f."id"
  FROM "pages" p
  CROSS JOIN (
    SELECT "id", "_order" FROM "projects"
    WHERE "featured" = true AND "_status" = 'published'
    ORDER BY "_order", "id"
    LIMIT 3
  ) f
  WHERE p."slug" = 'startsida';

  INSERT INTO "_pages_v_rels" ("order", "parent_id", "path", "projects_id")
  SELECT ROW_NUMBER() OVER (PARTITION BY v."id" ORDER BY f."_order", f."id"), v."id", 'version.featured.projects', f."id"
  FROM "_pages_v" v
  JOIN "pages" p ON p."id" = v."parent_id"
  CROSS JOIN (
    SELECT "id", "_order" FROM "projects"
    WHERE "featured" = true AND "_status" = 'published'
    ORDER BY "_order", "id"
    LIMIT 3
  ) f
  WHERE p."slug" = 'startsida' AND v."latest" = true;

  ALTER TABLE "projects" DROP COLUMN "featured";
  ALTER TABLE "_projects_v" DROP COLUMN "version_featured";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages" DROP CONSTRAINT "pages_hero_logo_id_media_id_fk";
  
  ALTER TABLE "pages_rels" DROP CONSTRAINT "pages_rels_projects_fk";
  
  ALTER TABLE "_pages_v" DROP CONSTRAINT "_pages_v_version_hero_logo_id_media_id_fk";
  
  ALTER TABLE "_pages_v_rels" DROP CONSTRAINT "_pages_v_rels_projects_fk";
  
  DROP INDEX "pages_hero_hero_logo_idx";
  DROP INDEX "pages_rels_projects_id_idx";
  DROP INDEX "_pages_v_version_hero_version_hero_logo_idx";
  DROP INDEX "_pages_v_rels_projects_id_idx";
  ALTER TABLE "projects" ADD COLUMN "featured" boolean DEFAULT false;
  ALTER TABLE "_projects_v" ADD COLUMN "version_featured" boolean DEFAULT false;
  -- Handskrivet: urvalet på startsidan blir "Visa på startsidan"-kryss igen
  UPDATE "projects" SET "featured" = true
  WHERE "id" IN (SELECT "projects_id" FROM "pages_rels" WHERE "path" = 'featured.projects');
  DELETE FROM "pages_rels" WHERE "path" = 'featured.projects';
  DELETE FROM "_pages_v_rels" WHERE "path" = 'version.featured.projects';
  ALTER TABLE "pages" DROP COLUMN "hero_logo_id";
  ALTER TABLE "pages" DROP COLUMN "featured_eyebrow";
  ALTER TABLE "pages" DROP COLUMN "featured_heading";
  ALTER TABLE "pages_rels" DROP COLUMN "projects_id";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_logo_id";
  ALTER TABLE "_pages_v" DROP COLUMN "version_featured_eyebrow";
  ALTER TABLE "_pages_v" DROP COLUMN "version_featured_heading";
  ALTER TABLE "_pages_v_rels" DROP COLUMN "projects_id";
  ALTER TABLE "settings" DROP COLUMN "tagline";`)
}
