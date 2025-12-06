module.exports = (sequelize, DataTypes) => {
  const Customer = sequelize.define('Customer', {
    firstName: { type: DataTypes.STRING, allowNull: false },
    lastName: { type: DataTypes.STRING },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    phone: { type: DataTypes.STRING },
    address: { type: DataTypes.TEXT }
  }, { underscored: true });
  return Customer;
};
