/*
* File: member.js
* Author: Siegenthaler Alexandra 
* Copyright: 2026, Siegenthaler Alexandra 
* Group: Szoft II/2/E
* Date: 2026-03-08
* Github: https://github.com/completefullstack/ternat.git
* Licenc: MIT
*/

import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'

const Member = sequelize.define('members', {
    teamId: { type: DataTypes.INTEGER,  allowNull: false  },
    fullName: { type: DataTypes.STRING,  allowNull: false  },
    position: { type: DataTypes.STRING,  allowNull: false  },
      
}, {
    timestamps: true,
    freezeTableName: true
})

export default Member
