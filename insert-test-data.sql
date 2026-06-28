-- Script de datos de prueba (alternativa SQL directa).
-- IMPORTANTE: se recomienda usar "npm run seed" en lugar de este script,
-- ya que el seed crea también los usuarios de prueba con contraseñas
-- correctamente hasheadas (bcrypt), algo que un INSERT plano no puede hacer.
-- Este archivo solo crea categorías y productos; ejecutar después de que
-- el backend haya creado las tablas (sequelize.sync).

INSERT INTO categories (nombre, createdAt, updatedAt) VALUES
('Electrónica', NOW(), NOW()),
('Computación', NOW(), NOW()),
('Accesorios', NOW(), NOW()),
('Hogar', NOW(), NOW());

INSERT INTO products (nombre, precio, descripcion, imageUrl, categoryId, createdAt, updatedAt) VALUES
('Smartphone Samsung Galaxy A55', 899.9, 'Pantalla AMOLED de 6.6 pulgadas, 256GB de almacenamiento', 'https://commons.wikimedia.org/wiki/Special:FilePath/Samsung_Galaxy_A55_5G_2024.jpg?width=600', 1, NOW(), NOW()),
('Laptop Lenovo IdeaPad 3', 1899.0, 'Procesador Intel Core i5, 8GB RAM, 512GB SSD', 'https://commons.wikimedia.org/wiki/Special:FilePath/Lenovo_Ideapad_3_20240401_121836.jpg?width=600', 2, NOW(), NOW()),
('Audífonos Sony WH-1000XM4', 1299.5, 'Cancelación de ruido activa, hasta 30 horas de batería', 'https://commons.wikimedia.org/wiki/Special:FilePath/Headphones_1.jpg?width=600', 1, NOW(), NOW()),
('Smartwatch Xiaomi Mi Band 9', 199.9, 'Pulsera inteligente con monitoreo de salud', 'https://commons.wikimedia.org/wiki/Special:FilePath/Mi_Band_2.jpg?width=600', 1, NOW(), NOW()),
('Mouse Logitech MX Master 3S', 349.0, 'Mouse ergonómico inalámbrico de alta precisión', 'https://commons.wikimedia.org/wiki/Special:FilePath/2017_Mysz_komputerowa_Logitech_MX_Master.jpg?width=600', 3, NOW(), NOW()),
('Teclado Mecánico Redragon K552', 159.9, 'Switches azules, retroiluminación RGB', 'https://commons.wikimedia.org/wiki/Special:FilePath/Keychron_K4_mechanical_keyboard.jpg?width=600', 3, NOW(), NOW()),
('Monitor LG UltraWide 29"', 1099.0, 'Resolución 2560x1080, panel IPS', 'https://commons.wikimedia.org/wiki/Special:FilePath/Monitor_ultrawide_21_9.jpg?width=600', 2, NOW(), NOW()),
('Cámara Web Logitech C920', 289.0, 'Full HD 1080p, ideal para videollamadas', 'https://commons.wikimedia.org/wiki/Special:FilePath/Webcam_(Logitech_c922).jpg?width=600', 2, NOW(), NOW()),
('Disco Duro Externo Seagate 2TB', 329.9, 'Conexión USB 3.0, portátil', 'https://commons.wikimedia.org/wiki/Special:FilePath/External_hard_drives.jpg?width=600', 3, NOW(), NOW()),
('Cargador Inalámbrico Anker', 89.9, 'Carga rápida Qi de 15W', 'https://commons.wikimedia.org/wiki/Special:FilePath/Wireless_Charging_Pad_2018.jpg?width=600', 3, NOW(), NOW()),
('Licuadora Oster Pro', 249.9, 'Motor de 600W, vaso de vidrio de 1.5L', 'https://commons.wikimedia.org/wiki/Special:FilePath/California_Kitchen_Blender_Renders_09.png?width=600', 4, NOW(), NOW()),
('Aspiradora Robot Xiaomi Mi Robot', 1399.0, 'Navegación inteligente, control desde app', 'https://commons.wikimedia.org/wiki/Special:FilePath/Mi_Robot_Vacuum.jpeg?width=600', 4, NOW(), NOW());
