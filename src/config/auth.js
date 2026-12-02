module.exports = {
  jwtSecret: process.env.JWT_SECRET || 'segredo-super-secreto-delivery',
  jwtExpiresIn: '1h',
  saltRounds: 10,
};