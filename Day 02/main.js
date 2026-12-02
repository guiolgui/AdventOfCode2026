const { log } = require('console');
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

            console.time('P2');
            console.log('Partie 2 :>> ',part_two(t));
            console.timeEnd('P2');
        })
        .catch((err) => {
            console.error(err);
        });
}

function part_one(t) {
    let result = 0;

    const basePattern = 'roygbv'.split('')
    let curIndex = 1;

    for(let path of t){
        const tPath = path.split('')
        result = 0;
        curIndex = 1;
        //pour chaque lettre je regarde son index
        for(let letter of tPath){
            let nextIndex = basePattern.findIndex(baseLetter => baseLetter == letter) + 1;
            // console.log(curIndex,nextIndex,letter);
            let cost = (nextIndex - curIndex);
            cost = cost <= 0 ? cost += 6 : cost;
            // console.log('cost=>',cost);
            result += cost;
            // result += (curIndex - nextIndex + 6 );
            curIndex = nextIndex;
        }
        console.log('Le cout du chemin', path, 'est', result)
    }

    return result;
}

function part_two(t) {
    let result = 0;

    //ecrit quasi à l'inverse
    const basePattern = 'rvbgyo'.split('')
    for (let path of t) {
        
        const tPath = path.split('')

        //dénombrer les lettres du path
        let countLetter = tPath.reduce((acc, curr) => {
            acc[curr] = (acc[curr] || 0) + 1;
            return acc;
        }, {});
        
        let rearrangedPath = '';
        for (let i = 0; i < 6;i++){
            //on regarde dans l'ordre des lettres les plus loins au fur et à mesure, et on repete X fois cette lettre (en fonction de son nb d'occurence dans le path (potentiellement 0))
            rearrangedPath += basePattern[i].repeat(countLetter[basePattern[i]] || 0 );
        }
        part_one([rearrangedPath]);
    }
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
