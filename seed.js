/**
 * Script de inicialización de datos de prueba.
 * Crea categorías, productos (con imagen y categoría) y usuarios de prueba
 * (uno CUSTOMER y uno ADMIN) usando los modelos de Sequelize, para que las
 * contraseñas queden correctamente hasheadas con bcrypt.
 *
 * Uso: npm run seed
 */
require('dotenv').config();
const sequelize = require('./src/config/database');
const { Product, Category } = require('./src/models/associations');
const User = require('./src/models/User');

const categoriasData = ['Electrónica', 'Computación', 'Accesorios', 'Hogar'];

const productosData = [
  {
    nombre: 'Smartphone Samsung Galaxy A55',
    precio: 899.90,
    descripcion: 'Pantalla AMOLED de 6.6 pulgadas, 256GB de almacenamiento',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Samsung_Galaxy_A55_5G_2024.jpg?width=600',
    categoria: 'Electrónica'
  },
  {
    nombre: 'Laptop Lenovo IdeaPad 3',
    precio: 1899.00,
    descripcion: 'Procesador Intel Core i5, 8GB RAM, 512GB SSD',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lenovo_Ideapad_3_20240401_121836.jpg?width=600',
    categoria: 'Computación'
  },
  {
    nombre: 'Audífonos Sony WH-1000XM4',
    precio: 1299.50,
    descripcion: 'Cancelación de ruido activa, hasta 30 horas de batería',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Headphones_1.jpg?width=600',
    categoria: 'Electrónica'
  },
  {
    nombre: 'Smartwatch Xiaomi Mi Band 9',
    precio: 199.90,
    descripcion: 'Pulsera inteligente con monitoreo de salud',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mi_Band_2.jpg?width=600',
    categoria: 'Electrónica'
  },
  {
    nombre: 'Mouse Logitech MX Master 3S',
    precio: 349.00,
    descripcion: 'Mouse ergonómico inalámbrico de alta precisión',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/2017_Mysz_komputerowa_Logitech_MX_Master.jpg?width=600',
    categoria: 'Accesorios'
  },
  {
    nombre: 'Teclado Mecánico Redragon K552',
    precio: 159.90,
    descripcion: 'Switches azules, retroiluminación RGB',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Keychron_K4_mechanical_keyboard.jpg?width=600',
    categoria: 'Accesorios'
  },
  {
    nombre: 'Monitor LG UltraWide 29"',
    precio: 1099.00,
    descripcion: 'Resolución 2560x1080, panel IPS',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Monitor_ultrawide_21_9.jpg?width=600',
    categoria: 'Computación'
  },
  {
    nombre: 'Cámara Web Logitech C920',
    precio: 289.00,
    descripcion: 'Full HD 1080p, ideal para videollamadas',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Webcam_(Logitech_c922).jpg?width=600',
    categoria: 'Computación'
  },
  {
    nombre: 'Disco Duro Externo Seagate 2TB',
    precio: 329.90,
    descripcion: 'Conexión USB 3.0, portátil',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/External_hard_drives.jpg?width=600',
    categoria: 'Accesorios'
  },
  {
    nombre: 'Cargador Inalámbrico Anker',
    precio: 89.90,
    descripcion: 'Carga rápida Qi de 15W',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Wireless_Charging_Pad_2018.jpg?width=600',
    categoria: 'Accesorios'
  },
  {
    nombre: 'Licuadora Oster Pro',
    precio: 249.90,
    descripcion: 'Motor de 600W, vaso de vidrio de 1.5L',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/California_Kitchen_Blender_Renders_09.png?width=600',
    categoria: 'Hogar'
  },
  {
    nombre: 'Aspiradora Robot Xiaomi Mi Robot',
    precio: 1399.00,
    descripcion: 'Navegación inteligente, control desde app',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mi_Robot_Vacuum.jpeg?width=600',
    categoria: 'Hogar'
  }
];

const usuariosData = [
  { nombre: 'Admin Marketplace', email: 'admin@marketplace.com', password: 'Admin123!', rol: 'ADMIN' },
  { nombre: 'Cliente de Prueba', email: 'cliente@marketplace.com', password: 'Cliente123!', rol: 'CUSTOMER' }
];

const seed = async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexión establecida. Sincronizando modelos...');
    await sequelize.sync({ alter: true });

    console.log('Creando categorías...');
    const categoriasMap = {};
    for (const nombre of categoriasData) {
      const [categoria] = await Category.findOrCreate({ where: { nombre } });
      categoriasMap[nombre] = categoria.id;
    }

    console.log('Creando/actualizando productos...');
    for (const p of productosData) {
      const datos = {
        nombre: p.nombre,
        precio: p.precio,
        descripcion: p.descripcion,
        imageUrl: p.imageUrl,
        categoryId: categoriasMap[p.categoria]
      };
      const existente = await Product.findOne({ where: { nombre: p.nombre } });
      if (existente) {
        // Actualiza productos ya existentes (por ejemplo, si se corrió el
        // seed antes con otras imágenes) en vez de dejarlos intactos.
        await existente.update(datos);
      } else {
        await Product.create(datos);
      }
    }

    console.log('Creando usuarios de prueba...');
    for (const u of usuariosData) {
      const existe = await User.findOne({ where: { email: u.email } });
      if (!existe) {
        await User.create(u); // el hook beforeCreate hashea el password
      }
    }

    console.log('\nSeed completado correctamente.');
    console.log('Usuarios de prueba:');
    console.log('  ADMIN    -> email: admin@marketplace.com    password: Admin123!');
    console.log('  CUSTOMER -> email: cliente@marketplace.com  password: Cliente123!');

    process.exit(0);
  } catch (error) {
    console.error('Error al ejecutar el seed:', error);
    process.exit(1);
  }
};

seed();
