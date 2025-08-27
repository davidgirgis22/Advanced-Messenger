// redis shim - node-redis style
class Client {
  constructor() { if(!global.__inMemoryStore) global.__inMemoryStore = new Map(); }
  async connect(){}
  async get(key){ return global.__inMemoryStore.has(key)?global.__inMemoryStore.get(key):null; }
  async set(key,value){ global.__inMemoryStore.set(key,value); return 'OK'; }
  async incr(key){ const cur=parseInt(global.__inMemoryStore.get(key)||'0',10); const next=cur+1; global.__inMemoryStore.set(key,String(next)); return next; }
  async del(key){ const has=global.__inMemoryStore.delete(key); return has?1:0; }
}
function createClient(){ return new Client(); }
module.exports = { createClient, Client };
