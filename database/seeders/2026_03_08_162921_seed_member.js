import db from '../../app/models/modrels.js';

async function up({context: QueryInterface}) {
  if(db.Member) {
    await db.Member.bulkCreate([
      { teamId:"1", fullName:"Luka Modric", position: "Csatar" },
      { teamId:"2", fullName:"Neymar", position: "Csatar" },
      { teamId:"3", fullName:"Luis Suarez", position: "Csatar" },
      
    ]);
  }else {
    await QueryInterface.bulkInsert('members', [

    ]);
  }

}

async function down({context: QueryInterface}) {
  await QueryInterface.bulkDelete('members');
}

export { up, down }
