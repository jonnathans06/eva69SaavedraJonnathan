CREATE TABLE IF NOT EXISTS pedidos (
    codigo TEXT PRIMARY KEY,
    cliente TEXT NOT NULL,
    categoria TEXT NOT NULL,
    cantidad INTEGER NOT NULL CHECK(cantidad > 0),
    precio_unitario REAL NOT NULL CHECK(precio_unitario >= 0),
    total REAL NOT NULL,
    codigo_despacho TEXT NOT NULL
);