import client from "./client.js";

async function init() {
  try {
    // 1. Basic SET and GET
    await client.set('user:1', 'Alice');
    const user1 = await client.get('user:1'); 
    console.log('GET user:1 ->', user1);

   
    const setIfMissing = await client.set('user:1', 'Bob', 'NX');
    console.log('SET user:1 Bob NX ->', setIfMissing); // null (already exists)

    
    await client.set('msg:temp', 'Hello for 10 seconds', 'EX', 10);
    const ttl = await client.ttl('msg:temp');
    console.log('msg:temp ->', await client.get('msg:temp'), `(TTL: ${ttl}s)`);

    // 4. Multiple keys at once: MSET and MGET
    await client.mset('user:2', 'Bob', 'user:3', 'Charlie');
    const users = await client.mget('user:1', 'user:2', 'user:3');
    console.log('MGET users ->', users);

    // 5. Numeric counters: INCR, INCRBY, DECR
    await client.set('count', 0);
    await client.incr('count');
    await client.incrby('count', 5);
    await client.decr('count');
    console.log('count after +1 +5 -1 ->', await client.get('count'));

    // 6. String manipulation: APPEND, STRLEN, GETRANGE
    await client.set('greeting', 'Hello');
    await client.append('greeting', ' Redis!');
    console.log('greeting ->', await client.get('greeting'));
    console.log('STRLEN greeting ->', await client.strlen('greeting'));
    console.log('GETRANGE greeting 0 4 ->', await client.getrange('greeting', 0, 4));

    // 7. Clean up keys
    await client.del('user:1', 'user:2', 'user:3', 'msg:temp', 'count', 'greeting');
    console.log('Cleaned up test keys.');
  } catch (err) {
    console.error('Redis error:', err);
  } finally {
    await client.quit();
  }
}

init();
