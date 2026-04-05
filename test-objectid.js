import mongoose from 'mongoose';

const badId = "64b8c9f1e1d2c9a1b2c3d4e";
console.log('Testing ObjectId creation:');

try {
  const objId = new mongoose.Types.ObjectId(badId);
  console.log('SUCCESS:', objId.toString());
} catch (e) {
  console.log('FAILED:', e.message);
}

const goodId = "507f1f77bcf86cd799439011";
try {
  const goodObjId = new mongoose.Types.ObjectId(goodId);
  console.log('GOOD ID SUCCESS:', goodObjId.toString());
} catch (e) {
  console.log('GOOD FAILED:', e.message);
}

