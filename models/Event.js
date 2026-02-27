import {Model, DataTypes} from "sequelize";
import {sequelize} from '../config/database.js';
import User from './User.js'

class Event extends Model {

}
Event.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.STRING,
        allowNull: false,

    },
    location: {
        type: DataTypes.STRING,
        allowNull: false,

    },
    imageUrl: {
        type: DataTypes.STRING,
        allowNull: false,

    },
    creatorId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },

    sequelize,
    modelName: 'Event',
    tableName: 'events',
    timestamps: true
})

 User.belongsToMany(Event, { through: 'EventRegistrations' });
 Event.belongsToMany(User, { through: 'EventRegistrations' });
export default Event;
