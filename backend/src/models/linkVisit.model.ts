import db from "configs/database";
import { DataTypes } from "sequelize";
import ShortLink from "./shortLink.model";

const LinkVisit = db.define(
  "link_visits",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    link_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    ip_address: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    user_agent: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    freezeTableName: true,
  },
);

LinkVisit.belongsTo(ShortLink, {
  foreignKey: "link_id",
});

export default LinkVisit;
