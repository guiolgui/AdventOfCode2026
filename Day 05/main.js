const tools = require('../General/tools');

let bLog = true; let sFileInput = 'input'; let bFile = false;
bFile = true;
// bLog = false;
// sFileInput = 'input_test';
let sTestP1 = false;
let sTestP2 = false;
// sTestP1 = true;
// sTestP2 = true;

const Operation = {
    'APPEND': 'APPEND',
    'MULTIPLY': 'MULTIPLY',
    'DIVISION': 'DIVISION',
    'REPLACE': 'REPLACE',
    'OCTAL': 'OCTAL',
    'BACKSPACE': 'BACKSPACE'
};


let stdFile = '';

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
            let t = data.split(' ');
            // console.time('P1');
            // console.log('Partie 1 :>> ',part_one(t));
            // console.timeEnd('P1');
            // if (bFile && stdFile != '' && stdFile != undefined){
            //     tools.writeFileSync("./output.txt",stdFile);
            // }

            stdFile = '';
            console.time('P2');
            console.log('Partie 2 :>> ',part_two(t));
            console.timeEnd('P2');
            if (bFile && stdFile != '' && stdFile != undefined){
                tools.writeFileSync("./output.txt",stdFile);
            }

        })
        .catch((err) => {
            console.error(err);
        });
}

function part_one(t) {
    stdoutl(t);
    let result = 0;
    let oPossible = {};
    // let iDisplay = 0;
    for (let i = 0; i < t.length; i++) {
        const elementOne = t[i];
        let resultOne = 0;
        resultOne = do_operation(elementOne, resultOne);
        input_possible(oPossible, resultOne,[elementOne]);

        for (let j = 0; j < t.length; j++) {
            const elementTwo = t[j];
            let resultTwo = resultOne;
            resultTwo = do_operation(elementTwo, resultTwo);
            input_possible(oPossible, resultTwo, [elementOne,elementTwo]);

            for (let k = 0; k < t.length; k++) {
                const elementThree = t[k];
                let resultThree = resultTwo;
                resultThree = do_operation(elementThree, resultThree);
                input_possible(oPossible, resultThree, [elementOne, elementTwo, elementThree]);

                //89: [9][*9][1->9] manquant
                // if ([elementOne, elementTwo, elementThree].includes('[9]') && [elementOne, elementTwo, elementThree].includes('[*9]') && [elementOne, elementTwo, elementThree].includes('[1->9]')){
                //     console.log('POURTANT ...', [elementOne, elementTwo, elementThree].join(' '),resultOne,resultTwo,resultThree);
                // }
            }
        }
    }
    jumpline();
    stdFile += JSON.stringify(oPossible, null, 2);
    for(let key of Object.keys(oPossible)){
        result += parseInt(key);
    }
    return result;
}

function part_two(t) {
    let result = 0;
    let oPossible = {};

    for(let ope of t){
        //initialisation
        let resInit = do_operation(ope, 0);
        input_possible(oPossible, resInit, [ope]);
    }
    
    //boucle infinie ?
    let endFlag = false;
    do {
        //récupérer les entrées n'ayant pas été compute
        let entries = Object.entries(oPossible).filter(e => e[1].all_done == false).map(e => e[0]); // je ne veux que les clés n'ayant pas été calculée
        // logTables(Object.entries(oPossible).filter(e => e[1].all_done == false).map(e=>e[0]));
        // return;
        // logTables(entries);
        if(entries.length == 0){
            endFlag = true;
        }
        for(let entry of entries){
            compute_all(oPossible,parseInt(entry),t);
        }
        // endFlag = true;
    } while (!endFlag);
    stdFile += JSON.stringify(oPossible, null, 2);
    for (let key of Object.keys(oPossible)) {
        result += parseInt(key);
    }
    return result;
}

function compute_all(oPossible,iDisplay,t){
    for(let ope of t){
        let result = do_operation(ope,iDisplay);
        if (String(result).length > 4 || result == 0){
            continue;
        }
        // console.log('ope', ope,'result',result);
        if (iDisplay != 0){
            input_possible(oPossible, result, [oPossible[String(iDisplay)].operations, ope]);
        } else {
            input_possible(oPossible, result, [ope]);
        }
    }
    try {
        oPossible[String(iDisplay)].all_done = true;
        
    } catch (error) {
        console.log('iDisplay',String(iDisplay));
        logTables(t);
        logTables(oPossible);
    }
    return oPossible;
}

function input_possible(oPossible,result,elements) {
    if (oPossible[result] == undefined){
        oPossible[result] = {
            'operations':elements.join(' '),
            'all_done' :false
        }
    }
    return oPossible;
}

function do_operation(sInput,iDisplay){
    let ope = '';
    if(String(sInput).includes('oct')){
        ope = Operation.OCTAL;
    } else if(String(sInput).includes('bksp')){
        ope = Operation.BACKSPACE;
    } else if (String(sInput).startsWith('[*')) {
        ope = Operation.MULTIPLY;
    } else if (String(sInput).startsWith('[/')) {
        ope = Operation.DIVISION;
    } else if (String(sInput).includes('->')) {
        ope = Operation.REPLACE;
    } else{
        ope = Operation.APPEND;
    }

    switch (ope) {
        case Operation.APPEND:
            return parseInt(append(sInput[1], iDisplay));
            break;
        case Operation.MULTIPLY:
            return parseInt(multiply(sInput[2], iDisplay));
            break;
        case Operation.DIVISION:
            return parseInt(divide(sInput[2],iDisplay));
            break;
        case Operation.REPLACE:
            return parseInt(replace(sInput[1], sInput[4],iDisplay));
            break;
        case Operation.OCTAL:
            return parseInt(octal(iDisplay));
            break;
        case Operation.BACKSPACE:
            return parseInt(backspace(iDisplay));
            break;
    }
}

function append(iInput,iDisplay){
    if (iDisplay == '0'){
        return iInput;
    }

    return parseInt(String(iDisplay).concat(iInput));
}

function multiply(iInput, iDisplay) {
    return iDisplay * iInput;
}

function divide(iInput, iDisplay) {
    return Math.floor( iDisplay / iInput );
}

function replace(iFrom,iTo, iDisplay) {
    return String(iDisplay).replaceAll(String(iFrom), String(iTo));
}

function octal(iDisplay) {
    return iDisplay.toString(8);
}

function backspace(iDisplay) {
    if (String(iDisplay).length <= 1){
        return 0;
    }
    
    return String(iDisplay).split('').slice(0,-1).join('');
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
        'input_test': 4268,
    }

    for (const [key, val] of Object.entries(testFiles)){
        
        tools.readFileSync(require('path').resolve(__dirname, key))
            .then((data) => {
                console.log('');
                console.log('test du fichier', key, 'attendu =>', val)
                let t = data.split(' ');
                let res = 0;
                console.time('P1');
                console.log('Partie 1 :>> ', res = part_one(t));
                console.timeEnd('P1');
                if (res==val){
                    console.log('Fichier OK !',res,val);
                } else {
                    console.error('!!!!!!!!!!Fichier nOK', res, val);
                }
                if (bFile && stdFile != '' && stdFile != undefined) {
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
        'input_test': 35332647,
    }

    for (const [key, val] of Object.entries(testFiles)) {

        tools.readFileSync(require('path').resolve(__dirname, key))
            .then((data) => {
                console.log('');
                console.log('test du fichier', key, 'attendu =>', val)
                let t = data.split(' ');
                let res = 0;
                console.time('P2');
                console.log('Partie 2 :>> ', res = part_two(t));
                console.timeEnd('P2');
                if (res == val) {
                    console.log('Fichier OK !', res, val);
                } else {
                    console.error('!!!!!!!!!!Fichier nOK', res, val);
                }
                if (bFile && stdFile != '' && stdFile != undefined) {
                    tools.writeFileSync("./output.txt", stdFile);
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }
}

main();
