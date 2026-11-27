const {nearest}=require('./algorithms');const [n,...a]=require('fs').readFileSync(0,'utf8').trim().split(/\s+/).map(Number);if(a.length!==n)throw Error('Invalid N');console.log(nearest(a).join(' '));
