module.exports = (sequelize, DataTypes) => {
  const Customer = sequelize.define("Customer", {
    customer_id: {
      type: DataTypes.STRING,
      allowNull: false,
      primaryKey: true,
    },
    first_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { isEmail: true },
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  Customer.associate = (models) => {
    Customer.hasMany(models.Sale, {
      foreignKey: "customer_id",
      as: "sales",
    });
  };

  return Customer;
};
 