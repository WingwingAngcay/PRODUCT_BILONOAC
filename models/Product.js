module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define("Product", {
    product_id: {
      type: DataTypes.STRING,
      allowNull: false,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    category: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    brand: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    supplier_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  Product.associate = (models) => {
    Product.belongsTo(models.Supplier, {
      foreignKey: "supplier_id",
      as: "supplier",
    });

    Product.hasMany(models.Inventory, {
      foreignKey: "product_id",
      as: "inventory",
    });

    Product.hasMany(models.Sale, {
      foreignKey: "product_id",
      as: "sales",
    });
  };

  return Product;
};
