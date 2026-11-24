-- Migración 003: Crear tabla de usuarios y usuario de prueba

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'planificador',
    creado_en TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(LOWER(email));

-- Usuario de prueba para desarrollo local
-- Email: planificador@mrp.local
-- Contraseña: POW2026 (hash bcrypt con costo 10)
INSERT INTO users (name, email, password, role)
VALUES (
    'Planificador MRP',
    'planificador@mrp.local',
    '$2b$10$2GMBguWL4jZLw1eHTgh3K.ZOIYxg4jVR10fAzFJ..oflXberSbP/O',
    'planificador'
)
ON CONFLICT (email) DO NOTHING;
