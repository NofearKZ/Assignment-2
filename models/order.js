module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define('Order', {}, { underscored: true });
  return Order;
};
