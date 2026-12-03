const tools = require('../General/tools');

let bLog = true; let sFileInput = 'input';
// bLog = false;
sFileInput = 'input_test';
const sTestP1 = false;
const sTestP2 = false;
sTestP1 = true;
sTestP2 = true;

function main() {

    if (sTestP1){
        testP1();
        return;
    }

    if (sTestP2) {
        testP2();
        return;
    }
    
    tools.readFileSync(require('path').resolve(__dirname, sFileInput))
        .then((data) => { 
            let t = data.split('\r\n');
            console.time('P1');
            console.log('Partie 1 :>> ',part_one(t));
            console.timeEnd('P1');

            // console.time('P2');
            // console.log('Partie 2 :>> ',part_two(t));
            // console.timeEnd('P2');
        })
        .catch((err) => {
            console.error(err);
        });
}

function part_one(t) {
    let result = 0;

    return result;
}

function part_two(t) {
    let result = 0;
    return result;
}

function logTables(tTable) {
    if (!bLog) {
        return;
    }
    console.table(tTable);
}

function stdout(sOutput) {
    if (!bLog) {
        return;
    }
    process.stdout.write(sOutput);
}

function jumpline() {
    if (!bLog) {
        return;
    }
    process.stdout.write(`\r\n`);
}

function stdoutl(sOutput) {
    if (!bLog) {
        return;
    }
    stdout(sOutput);
    jumpline();
}

function testP1(){
    // nameFile: result
    const testFiles = {
        'input_test':1,
    }

    for (const [key, val] of Object.entries(testFiles)){
        
        tools.readFileSync(require('path').resolve(__dirname, key))
            .then((data) => {
                console.log('');
                console.log('test du fichier', key, 'attendu =>', val)
                let t = data.split('\r\n');
                let res = 0;
                console.time('P1');
                console.log('Partie 1 :>> ', res = part_one(t.map(e => e.split(''))));
                console.timeEnd('P1');
                if (res==val){
                    console.log('Fichier OK !',res,val);
                } else {
                    console.error('!!!!!!!!!!Fichier nOK', res, val);
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }
}

function testP2() {
    // nameFile: result
    const testFiles = {
        'input_test': 1,
    }

    for (const [key, val] of Object.entries(testFiles)) {

        tools.readFileSync(require('path').resolve(__dirname, key))
            .then((data) => {
                console.log('');
                console.log('test du fichier', key, 'attendu =>', val)
                let t = data.split('\r\n');
                let res = 0;
                console.time('P2');
                console.log('Partie 2 :>> ', res = part_two(t.map(e => e.split(''))));
                console.timeEnd('P2');
                if (res == val) {
                    console.log('Fichier OK !', res, val);
                } else {
                    console.error('!!!!!!!!!!Fichier nOK', res, val);
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }
}

main();
