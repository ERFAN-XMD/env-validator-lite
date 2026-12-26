const test=require('node:test');const assert=require('node:assert/strict');const{validateEnv}=require('../src');
test('validates types',()=>{const r=validateEnv({PORT:{type:'number',default:3000},API_KEY:{required:true}},{API_KEY:'x'});assert.deepEqual(r.values,{PORT:3000,API_KEY:'x'});});
test('reports missing',()=>assert.match(validateEnv({API_KEY:{required:true}},{}).errors[0],/required/));
