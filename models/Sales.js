module.exports = (sequelize, DataTypes) => {
  const Sale = sequelize.define("Sale", {
    sale_id: {
      type: DataTypes.STRING,
      allowNull: false,
      primaryKey: true,
    },
    product_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    customer_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    sale_date: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  });

  Sale.associate = (models) => {
    Sale.belongsTo(models.Product, {
      foreignKey: "product_id",
      as: "product",
    });

    Sale.belongsTo(models.Customer, {
      foreignKey: "customer_id",
      as: "customer",
    });
  };

  return Sale;
};
