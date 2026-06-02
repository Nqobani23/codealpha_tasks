-- Optional demo users (password is "password123" hashed via bcrypt)
INSERT INTO users (name, email, password_hash) VALUES
('Demo Admin', 'admin@taskflow.dev', '$2a$10$zN5b9pNkpqJ8wXkM3Rgo5OQYpKb2YqzZqHj5j6Iy5kQ9zX2W3vJYa'),
('Demo Member', 'member@taskflow.dev', '$2a$10$zN5b9pNkpqJ8wXkM3Rgo5OQYpKb2YqzZqHj5j6Iy5kQ9zX2W3vJYa')
ON CONFLICT (email) DO NOTHING;
