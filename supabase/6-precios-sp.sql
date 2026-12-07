-- Essence & Co · Mi stock — paso 6: precio sobre pedido en la tabla pública stock_publico
-- Pégalo en Supabase > SQL Editor > New query > Run. Se puede correr más de una vez sin problema.
-- Mi stock manda aquí la escala sobre pedido (6 precios de venta) de los perfumes que quedan en 0 frascos.
-- Nunca se guarda el costo de Ian: solo precios de venta.
alter table public.stock_publico add column if not exists precios_sp jsonb;
notify pgrst, 'reload schema';
