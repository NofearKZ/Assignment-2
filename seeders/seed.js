const db = require('../models');

(async ()=>{
  try {
    await db.sequelize.sync({ alter: true });
    await db.Customer.bulkCreate([
      {firstName:'Alice', lastName:'A', email:'alice@example.com'},
      {firstName:'Bob', lastName:'B', email:'bob@example.com'}
    ], { ignoreDuplicates: true });
    await db.Product.bulkCreate([
      {name:'Milk', description:'1L carton', price:1.50, inventory:100},
      {name:'Cheese', description:'200g block', price:3.75, inventory:50}
    ], { ignoreDuplicates: true });
    console.log('Seeded');
    process.exit(0);
  } catch (err) {
    console.error('Seed error', err);
    process.exit(1);
  }
})();
