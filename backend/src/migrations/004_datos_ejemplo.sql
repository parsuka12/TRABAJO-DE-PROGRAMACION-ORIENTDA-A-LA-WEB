-- Migración 004: Cargar datos de ejemplo (idempotente)
-- Ejecutar DESPUÉS de 001_crear_tablas_base.sql (requiere tabla articulos y bom)

-- Artículos de ejemplo: bicicleta, rueda y cuadro
INSERT INTO articulos (codigo, nombre, stock, stock_seguridad, tiempo_entrega, lote_minimo, multiplo) VALUES
('BICI',   'Bicicleta', 10, 0, 1, 0, 1),
('RUEDA',  'Rueda',     40, 0, 1, 0, 1),
('CUADRO', 'Cuadro',    15, 0, 2, 0, 1)
ON CONFLICT (codigo) DO NOTHING;

-- BOM: la bicicleta necesita 2 ruedas y 1 cuadro
INSERT INTO bom (articulo_id, componente_id, cantidad)
SELECT p.id, h.id, v.cantidad
FROM (VALUES ('BICI','RUEDA',2), ('BICI','CUADRO',1)) AS v(padre, hijo, cantidad)
JOIN articulos p ON p.codigo = v.padreS
JOIN articulos h ON h.codigo = v.hijo
ON CONFLICT (articulo_id, componente_id) DO NOTHING;
