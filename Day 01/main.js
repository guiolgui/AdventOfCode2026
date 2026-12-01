const tools = require('../General/tools');

let bLog = true; let sFileInput = 'input';
// bLog = false;
// sFileInput = 'input_test';

function main() {
    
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
    let most = 1;
    let least = 1;
    
    let oIds = {};
    for(let id of t){
        if (oIds[id] == undefined){
            oIds[id] = 0;
        }
        oIds[id]++;
    }
    console.log(JSON.stringify(oIds))
    const tSortedIds = Object.entries(oIds).sort((a, b) => { return b[1] - a[1] })
    logTables(tSortedIds);
    
    let len = tSortedIds.length-1;
    for(let i = 0;i<=2;i++){
        console.log(tSortedIds[i][0])
        most *= parseInt(tSortedIds[i][0]);
        least *= parseInt(tSortedIds[len-i][0]);
    }



    return [most, least];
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


main();
