const tools = require('../General/tools');

let bLog = true; let sFileInput = 'input'; let bFile = false;
bFile = true;
// bLog = false;
// sFileInput = 'input_test';
let sTestP1 = false;
let sTestP2 = false;

let stdFile = '';
// sTestP1 = true;
// sTestP2 = true;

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
            // console.time('P1');
            // console.log('Partie 1 :>> ',part_one(t));
            // console.timeEnd('P1');

            // if (stdFile != '' && stdFile != undefined){
            //     tools.writeFileSync("./output.txt",stdFile);
            // }

            stdFile = '';
            console.time('P2');
            console.log('Partie 2 :>> ',part_two(t.join('')));
            console.timeEnd('P2');
            if (stdFile != '' && stdFile != undefined) {
                tools.writeFileSync("./output.txt", stdFile);
            }
        })
        .catch((err) => {
            console.error(err);
        });
}

function part_one(t) {
    let result = 0;

    //pour chaque chaine de char, lui rajouter autant de ? à la fin que sa longueur
    // console.log('isMatching',isMatching('toto','titi'));
    // console.log('isMatching',isMatching('r','v'));
    // console.log('isMatching',isMatching('?r','v?'));
    // console.log('isMatching', isMatching('??bg','?v??'));

    //on split a chaque nombre de char, jusqu'a trouver un match parfait
    for (let barCode of t) {
        stdoutl('----------------------------');
        stdoutl(['⚙️',barCode].join(' '))
        stdoutl('----------------------------');
        let endFlag = 'X';
        let i = 0;
        do {
            endFlag = 'X';
            i++;
            const regex = new RegExp(`.{1,${i}}`, 'g');
            let splitted = barCode.match(regex).filter(item => !/^\?+$/.test(item));
            stdoutl(['TEST COUT ==>',i].join(' '))
            // stdoutl(splitted)
            for (let j = 0; j<splitted.length-1;j++){
                for (let k = j + 1; k < splitted.length;k++){
                    let str1 = splitted[j];
                    let str2 = splitted[k];
                    str2 += '?'.repeat(Math.max(0, str1.length - str2.length))
                    stdoutl(['📝', str1, '\r\n📝', str2].join(' '));
                    if (!isMatching(str1, str2)) {
                        stdoutl(['❌', 'DONT MATCH'].join(' '))
                        endFlag = '';
                        break;
                    } else {
                        stdoutl(['✔️', 'MATCH !'].join(' '))
                    }
                }
                if (endFlag == ''){
                    break;
                }
            }
        } while (endFlag != 'X');

        stdoutl(['🎯','FINAL COUT ==>',i].join(' '))
        jumpline();
        result += i;
    }

    return result;
}

function isMatching(str1,str2){
    // console.log(str1,str2);
    
    for(let i =0; i < str1.length ;i++){
        if (str1[i] == str2[i]){
            continue;
        }
        if (str1[i] == '?' || str2[i] == '?') {
            continue;
        }
        return false;
    }
    return true;
}

function part_two(t) {
    let result = 0;
    result = part_one([t])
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
    if (bFile) {
        stdFile += sOutput;
        return;
    }
    process.stdout.write(sOutput);
}

function jumpline() {
    if (!bLog) {
        return;
    }
    if (bFile) {
        stdFile += `\r\n`;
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
        'input_test':21,
    }

    for (const [key, val] of Object.entries(testFiles)){
        
        tools.readFileSync(require('path').resolve(__dirname, key))
            .then((data) => {
                console.log('');
                console.log('test du fichier', key, 'attendu =>', val)
                let t = data.split('\r\n');
                let res = 0;
                console.time('P1');
                console.log('Partie 1 :>> ', res = part_one(t));
                console.timeEnd('P1');
                if (res==val){
                    console.log('Fichier OK !',res,val);
                } else {
                    console.error('!!!!!!!!!!Fichier nOK', res, val);
                }

                if (stdFile != '' && stdFile != undefined) {
                    tools.writeFileSync("./output.txt", stdFile);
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
        'input_test_2_1': 16,
    }

    for (const [key, val] of Object.entries(testFiles)) {

        tools.readFileSync(require('path').resolve(__dirname, key))
            .then((data) => {
                console.log('');
                console.log('test du fichier', key, 'attendu =>', val)
                let t = data.split('\r\n').join('');
                let res = 0;
                stdoutl(t)
                console.time('P2');
                console.log('Partie 2 :>> ', res = part_two(t));
                console.timeEnd('P2');
                if (res == val) {
                    console.log('Fichier OK !', res, val);
                } else {
                    console.error('!!!!!!!!!!Fichier nOK', res, val);
                }
                if (stdFile != '' && stdFile != undefined) {
                    tools.writeFileSync("./output.txt", stdFile);
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }
}

main();
