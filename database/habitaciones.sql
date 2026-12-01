CREATE TABLE IF NOT EXISTS public.habitaciones (
  id SERIAL PRIMARY KEY,
  numero VARCHAR(20) NOT NULL UNIQUE,
  tipo VARCHAR(50) NOT NULL,
  capacidad INTEGER NOT NULL CHECK (capacidad > 0),
  precio_noche NUMERIC(10, 2) NOT NULL CHECK (precio_noche >= 0),
  disponible BOOLEAN NOT NULL DEFAULT TRUE,
  descripcion TEXT NOT NULL DEFAULT ''
);
