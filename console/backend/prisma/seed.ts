import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create default settings
  await prisma.setting.createMany({
    data: [
      { sKey: 'signal100', sValue: '0', sApi: 0 },
      { sKey: 'panic', sValue: '0', sApi: 0 },
      { sKey: 'priority', sValue: '0', sApi: 0 },
      { sKey: 'gamezone', sValue: 'San Andreas', sApi: 0 },
    ],
    skipDuplicates: true,
  });

  console.log('✅ Settings created');

  // Create test departments
  const departments = await prisma.department.createMany({
    data: [
      {
        name: 'Los Santos Police Department',
        type: 1, // MDT
        groups: 'lspd',
        trainingField: 'LSPD Training',
      },
      {
        name: 'Los Santos Sheriff Department',
        type: 1, // MDT
        groups: 'lssd',
        trainingField: 'LSSD Training',
      },
      {
        name: 'Communications',
        type: 2, // CAD
        groups: 'dispatch',
        trainingField: 'Dispatch Training',
      },
      {
        name: 'Civilian',
        type: 3, // Civil
        groups: 'civ',
        trainingField: null,
      },
      {
        name: 'Fire Department',
        type: 4, // Fire
        groups: 'fire',
        trainingField: 'Fire Training',
      },
    ],
    skipDuplicates: true,
  });

  console.log(`✅ ${departments.count} departments created`);

  // Create test users
  const users = await prisma.user.createMany({
    data: [
      {
        fid: 1,
        name: 'Admin User',
        department: 0,
        steamId: 'STEAM_0:0:00000001',
        notebook: 'Admin notebook',
      },
      {
        fid: 2,
        name: 'John Smith',
        department: 1,
        steamId: 'STEAM_0:0:00000002',
        notebook: 'Officer notes',
      },
      {
        fid: 3,
        name: 'Jane Dispatcher',
        department: 2,
        steamId: 'STEAM_0:0:00000003',
        notebook: 'Dispatch notes',
      },
      {
        fid: 4,
        name: 'Bob Civilian',
        department: 3,
        steamId: 'STEAM_0:0:00000004',
        notebook: '',
      },
    ],
    skipDuplicates: true,
  });

  console.log(`✅ ${users.count} users created`);

  // Create test characters
  const characters = await prisma.character.createMany({
    data: [
      {
        owner: 4,
        name: 'Michael Johnson',
        birth: '1985-05-15',
        sex: 1,
        race: 1,
        drivingLicense: 1,
        gunLicense: 0,
        address: '123 Grove Street, Los Santos',
        work: 'Mechanic',
        description: 'Average height, brown hair, blue eyes',
        ssn: '123-45-6789',
        medDiseases: 'None',
        medAllergy: 'Peanuts',
        medDrugs: 'None',
        medContact: 'Jane Johnson - 555-0123',
        medHeight: '180cm',
        medWeight: '75kg',
        image: '',
      },
      {
        owner: 4,
        name: 'Sarah Williams',
        birth: '1990-08-22',
        sex: 2,
        race: 1,
        drivingLicense: 1,
        gunLicense: 1,
        address: '456 Vinewood Blvd, Los Santos',
        work: 'Lawyer',
        description: 'Tall, blonde hair, green eyes',
        ssn: '987-65-4321',
        medDiseases: 'Asthma',
        medAllergy: 'None',
        medDrugs: 'Albuterol',
        medContact: 'Emergency - 911',
        medHeight: '170cm',
        medWeight: '60kg',
        image: '',
      },
    ],
    skipDuplicates: true,
  });

  console.log(`✅ ${characters.count} characters created`);

  // Create test vehicles
  const vehicles = await prisma.characterVehicle.createMany({
    data: [
      {
        owner: 4,
        charId: 1,
        mark: 'Declasse',
        model: 'Premier',
        plate: 'ABC123',
        color: 'Black',
        description: 'Sedan, 4-door',
        vin: 'VIN123456789ABCDEF',
      },
      {
        owner: 4,
        charId: 2,
        mark: 'Benefactor',
        model: 'Schafter',
        plate: 'XYZ789',
        color: 'Silver',
        description: 'Luxury sedan',
        vin: 'VIN987654321FEDCBA',
      },
    ],
    skipDuplicates: true,
  });

  console.log(`✅ ${vehicles.count} vehicles created`);

  console.log('🎉 Database seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
