module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define('Product', {
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    price: { type: DataTypes.DECIMAL(12,2), allowNull: false },
    inventory: { type: DataTypes.INTEGER, defaultValue: 0 }
  }, { underscored: true });
  return Product;
};
