export type Item={name:string;grams:number;kcal:number;protein:number;carbs:number;fat:number;fiber:number|null;group:string;source?:string};
export type Meal={id:string;user:string;room:string;date:string;type:string;items:Item[];photos:string[];created?:string};
export const types=['早餐','午餐','晚餐','點心'];
export const animals=[{id:'bear',name:'小熊',emoji:'🐻'},{id:'rabbit',name:'兔子',emoji:'🐰'},{id:'fox',name:'狐狸',emoji:'🦊'}];
export const foods:Item[]=[
{name:'白飯',grams:100,kcal:130,protein:2.7,carbs:28.2,fat:.3,fiber:.4,group:'grain'},
{name:'糙米飯',grams:100,kcal:123,protein:2.7,carbs:25.6,fat:1,fiber:1.6,group:'whole'},
{name:'熟雞胸肉',grams:100,kcal:165,protein:31,carbs:0,fat:3.6,fiber:0,group:'protein'},
{name:'雞蛋',grams:50,kcal:78,protein:6.3,carbs:.6,fat:5.3,fiber:0,group:'protein'},
{name:'板豆腐',grams:100,kcal:88,protein:8.5,carbs:2,fat:5,fiber:.5,group:'protein'},
{name:'花椰菜',grams:100,kcal:35,protein:2.4,carbs:7.2,fat:.4,fiber:3.3,group:'vegetable'},
{name:'燙青菜',grams:100,kcal:30,protein:2,carbs:4,fat:.5,fiber:2.5,group:'vegetable'},
{name:'蘋果',grams:100,kcal:52,protein:.3,carbs:13.8,fat:.2,fiber:2.4,group:'fruit'},
{name:'香蕉',grams:100,kcal:89,protein:1.1,carbs:22.8,fat:.3,fiber:2.6,group:'fruit'},
{name:'原味燕麥',grams:40,kcal:152,protein:5.2,carbs:27,fat:2.8,fiber:4,group:'whole'},
{name:'無糖豆漿',grams:250,kcal:83,protein:8,carbs:3,fat:4.3,fiber:1,group:'protein'},
{name:'原味優格',grams:100,kcal:63,protein:5,carbs:7,fat:1.6,fiber:0,group:'dairy'},
{name:'鮭魚',grams:100,kcal:208,protein:20,carbs:0,fat:13,fiber:0,group:'protein'},
{name:'食用油',grams:5,kcal:45,protein:0,carbs:0,fat:5,fiber:0,group:'other'}
].map(x=>({...x,source:'內建常見食物參考值，非實際測量'}));
export function total(items:Item[]){return items.reduce((a,i)=>({kcal:a.kcal+i.kcal,protein:a.protein+i.protein,carbs:a.carbs+i.carbs,fat:a.fat+i.fat,fiber:a.fiber+(i.fiber??0)}),{kcal:0,protein:0,carbs:0,fat:0,fiber:0});}
export function score(items:Item[]){const t=total(items),g=new Set(items.map(i=>i.group)),veg=items.filter(i=>i.group==='vegetable').reduce((s,i)=>s+i.grams,0);const p=Math.min(25,Math.floor(t.protein/20*25));const v=Math.min(25,Math.floor(veg/100*25));const diversity=Math.min(25,[g.has('protein')||g.has('dairy'),g.has('vegetable')||g.has('fruit'),g.has('grain')||g.has('whole')].filter(Boolean).length*8+(g.has('whole')?1:0));const combo=(g.has('protein')?9:0)+(g.has('vegetable')?8:0)+(g.has('grain')||g.has('whole')?8:0);return {value:p+v+diversity+combo,eligible:t.protein>=15&&veg>=80&&(g.has('grain')||g.has('whole'))&&p+v+diversity+combo>=70,reason:`蛋白質 ${p}/25・蔬菜 ${v}/25・多樣性 ${diversity}/25・搭配 ${combo}/25`};}
export function scale(i:Item,grams:number):Item{const n=grams/i.grams;return {...i,grams,kcal:i.kcal*n,protein:i.protein*n,carbs:i.carbs*n,fat:i.fat*n,fiber:i.fiber===null?null:i.fiber*n};}
export function today(){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}
export function validItems(items:unknown):items is Item[]{return Array.isArray(items)&&items.length>0&&items.length<=30&&items.every(i=>i&&typeof i.name==='string'&&i.name.trim().length>0&&i.name.length<=100&&['protein','grain','whole','vegetable','fruit','dairy','other'].includes(i.group)&&['grams','kcal','protein','carbs','fat'].every(k=>typeof i[k]==='number'&&Number.isFinite(i[k])&&i[k]>=0&&i[k]<=10000)&&i.grams>0&&(i.fiber===null||typeof i.fiber==='number'&&Number.isFinite(i.fiber)&&i.fiber>=0&&i.fiber<=1000));}
