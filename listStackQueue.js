import client from './client.js';

async function init() {
  try {
    // 1. LIST basics (LPUSH, RPUSH, LRANGE, LLEN, LINDEX)
    await client.del('hint:twosum');
    await client.lpush('hint:twosum', 'Use HashMap', 'Calculate the complement');
    await client.rpush('hint:twosum', 'Return the two indices');

    console.log('--- LIST ---');
    console.log('LLEN hint:twosum ->', await client.llen('hint:twosum'));
    console.log('LRANGE 0 -1 ->', await client.lrange('hint:twosum', 0, -1));
    console.log('LINDEX 0 ->', await client.lindex('hint:twosum', 0));

    // Trim list to keep only indices 0..1
    await client.ltrim('hint:twosum', 0, 1);
    console.log('After LTRIM 0 1 ->', await client.lrange('hint:twosum', 0, -1));

    // 2. STACK (LIFO - Last In, First Out): LPUSH + LPOP
    await client.del('stack:pages');
    await client.lpush('stack:pages', 'Home');
    await client.lpush('stack:pages', 'About');
    await client.lpush('stack:pages', 'Profile');

    
    console.log('Full stack ->', await client.lrange('stack:pages', 0, -1));
    console.log('LPOP ->', await client.lpop('stack:pages')); // Profile
    console.log('LPOP ->', await client.lpop('stack:pages')); // About
    console.log('Remaining ->', await client.lrange('stack:pages', 0, -1));

    // 3. QUEUE (FIFO - First In, First Out): RPUSH + LPOP
    await client.del('queue:jobs');
    await client.rpush('queue:jobs', 'job:1');
    await client.rpush('queue:jobs', 'job:2');
    await client.rpush('queue:jobs', 'job:3');

    console.log('\n--- QUEUE (FIFO) ---');
    console.log('Full queue ->', await client.lrange('queue:jobs', 0, -1));
    console.log('LPOP ->', await client.lpop('queue:jobs')); // job:1
    console.log('LPOP ->', await client.lpop('queue:jobs')); // job:2
    console.log('Remaining ->', await client.lrange('queue:jobs', 0, -1));

    // 4. Clean up keys
    await client.del('hint:twosum', 'stack:pages', 'queue:jobs');
    console.log('\nCleaned up test keys.');
  } catch (err) {
    console.error('Redis error:', err);
  } finally {
    await client.quit();
  }
}

init();
