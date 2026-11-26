-- =====================================================================
-- Módulo de facturación · Paso 7: Ingresos Brutos del emisor
--
-- Agrega a `emisores`:
--   - iibb: situación o número de inscripción en Ingresos Brutos, tal
--           como tiene que figurar impreso en la factura. Es texto
--           libre: puede ser un número de inscripción, el CUIT (régimen
--           simplificado de CABA), "No alcanzado" o "Exento".
--
-- Sin este dato el emisor no queda listo para facturar.
--
-- Correr primero en innova-trabajosocial-develop y después en
-- innova-trabajosocial (producción), ANTES de mergear el código.
-- =====================================================================

alter table public.emisores
  add column if not exists iibb text;