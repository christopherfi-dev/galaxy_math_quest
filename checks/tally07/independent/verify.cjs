// Run only on the trusted local game file. No network or browser required.
const {execFileSync}=require('node:child_process'),fs=require('fs'),crypto=require('crypto'),path=require('path');
const game=process.argv[2]||'docs/tally-demo/index.html',body=fs.readFileSync(game);
console.log('Git blob '+crypto.createHash('sha1').update('blob '+body.length+'\0').update(body).digest('hex'));
for(const suite of ['core','guidance','optional','flight'])execFileSync(process.execPath,[path.join(__dirname,'run.cjs'),game,path.join(__dirname,suite+'.js')],{stdio:'inherit'});
