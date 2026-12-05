-- O card "Portal de Documentação Dev" deixa de ser "Em breve": o portal
-- passa a ser servido pelo Admin em /portal (ADR-013 / Fase 08).
UPDATE "dashboard_module"
SET "status" = 'AVAILABLE'
WHERE "slug" = 'documentation' AND "status" = 'SOON';
