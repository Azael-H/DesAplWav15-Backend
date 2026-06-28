const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generarToken = (user) => {
  return jwt.sign(
    { id: user.id, nombre: user.nombre, email: user.email, rol: user.rol },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

exports.register = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Nombre, email y contraseña son requeridos',
        data: null
      });
    }

    const existente = await User.findOne({ where: { email } });
    if (existente) {
      return res.status(409).json({
        success: false,
        message: 'El correo ya está registrado',
        data: null
      });
    }

    // Los registros públicos siempre se crean como CUSTOMER.
    // El rol ADMIN solo se asigna mediante el seed inicial o directamente en la base de datos.
    const user = await User.create({ nombre, email, password, rol: 'CUSTOMER' });
    const token = generarToken(user);

    res.status(201).json({
      success: true,
      message: 'Usuario registrado correctamente',
      data: {
        token,
        user: { id: user.id, nombre: user.nombre, email: user.email, rol: user.rol }
      }
    });
  } catch (error) {
    console.error('Error al registrar usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error al registrar usuario',
      data: null
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email y contraseña son requeridos',
        data: null
      });
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas',
        data: null
      });
    }

    const passwordValido = await user.compararPassword(password);
    if (!passwordValido) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas',
        data: null
      });
    }

    const token = generarToken(user);

    res.json({
      success: true,
      message: 'Inicio de sesión exitoso',
      data: {
        token,
        user: { id: user.id, nombre: user.nombre, email: user.email, rol: user.rol }
      }
    });
  } catch (error) {
    console.error('Error al iniciar sesión:', error);
    res.status(500).json({
      success: false,
      message: 'Error al iniciar sesión',
      data: null
    });
  }
};

exports.me = async (req, res) => {
  res.json({
    success: true,
    message: 'Usuario autenticado',
    data: req.user
  });
};
