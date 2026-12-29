-- Add Fluxer OAuth provider ID to Users.
--
-- This is a deliberate exception to the frozen schema (like Images.PerceptualHashLegacy
-- and InstanceIndex). The column is nullable because not every user logs in with
-- Fluxer, and existing Discord-only users have NULL here.
--
-- A unique partial index ensures two users cannot claim the same Fluxer ID,
-- while allowing many NULLs (users without Fluxer linked).
ALTER TABLE "Users" ADD COLUMN "FluxerId" text NULL;

CREATE UNIQUE INDEX "IX_Users_FluxerId" ON "Users" ("FluxerId") WHERE "FluxerId" IS NOT NULL;
