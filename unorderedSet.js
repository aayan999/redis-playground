import client from './client.js';

async function init() {
  try {
    // Adding members to the set
    await client.sadd('online:users', 'aayan', 'aftab', 'rehan');
    console.log('Members:', await client.smembers('online:users'));

    // Count of members in the set
    const count = await client.scard('online:users');
    console.log('Count:', count);

    // Check if a member is present
    const isPresent = await client.sismember('online:users', 'aayan');
    console.log(isPresent === 1 ? 'Member is present' : 'Member is not present');

    // Remove a member from the set
    await client.srem('online:users', 'aayan');
    console.log('After SREM:', await client.smembers('online:users'));

    // Delete the entire set key
    await client.del('online:users');
    console.log('After DEL:', await client.smembers('online:users'));
  } catch (error) {
    console.error('Something went wrong:', error);
  } finally {
    await client.quit();
  }
}

init();
