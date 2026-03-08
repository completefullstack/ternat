import db from '../../app/models/modrels.js';

async function up({context: QueryInterface}) {
  if(db.Team) {
    await db.Team.bulkCreate([
      { name:"Manchester City", city:"Manchester", league:"Premier League" },
      { name:"Manchester United", city:"Manchester", league:"Premier League" },
      { name:"Chelsea", city:"London", league:"Premier League" },

      
    ]);
  }else {
    await QueryInterface.bulkInsert('teams', [

    ]);
  }

}

async function down({context: QueryInterface}) {
  await QueryInterface.bulkDelete('teams');
}

export { up, down }
