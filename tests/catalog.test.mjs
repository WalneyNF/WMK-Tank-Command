import {test} from 'node:test';import assert from 'node:assert/strict';import {defaults,validate,load,save,upsert,remove,duplicate} from '../catalog.mjs';
test('catálogo inicial válido',()=>assert.ok(defaults().every(validate)));
test('CRUD e duplicação',()=>{let a=defaults(),v=duplicate(a[0],'copy');a=upsert(a,v);assert.equal(a.length,6);a=upsert(a,{...v,name:'Editado'});assert.equal(a.find(x=>x.id==='copy').name,'Editado');assert.equal(remove(a,'copy').length,5)});
test('persistência e catálogo vazio',()=>{let data=new Map(),s={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};assert.equal(load(s).length,5);save(s,[]);assert.deepEqual(load(s),[])});
test('rejeita atributos inválidos e URLs não seguras',()=>{let v=defaults()[0];assert.equal(validate({...v,hp:-1}),false);assert.equal(validate({...v,images:['javascript:alert(1)']}),false)});
