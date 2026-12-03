const tools = require('../General/tools');

let bLog = true; let sFileInput = 'input';
// bLog = false;
sFileInput = 'input';
let sTestP1 = false;
let sTestP2 = false;
// sTestP1 = true;
// sTestP2 = true;

function main() {

    if (sTestP1) {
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
            console.log('Partie 1 :>> ',part_one(t.map(e=>e.split(''))));
            console.timeEnd('P1');

            console.time('P2');
            console.log('Partie 2 :>> ', part_two(t.map(e => e.split(''))));
            console.timeEnd('P2');
        })
        .catch((err) => {
            console.error(err);
        });
}


const c_arbre   = '#';
const c_ground  = '.';

function part_one(t) {
    let result = 0;

    //get dimension
    const width = t[0].length;
    const height = t.length;
    //console.log('anaylse du tableau de',width, 'sur', height)

    //pour chaque arbre, je vais chercher s'il fait partie d'un carré en tant que coin haut gauche
    //idée : retenir sa position, et pour chaque arbre a sa droite, ca me donne sa longueur de côté
    //je cherche a cette meme longueur si arbre dans les 4 coins
    for (let i = 0; i < height;i++){
        for(let j=0;j<width;j++){
            if(t[i][j] != c_arbre){
                continue;
            }
            //console.log('Arbre trouvé à ', i, '/', j);
            let endFlag = '';
            let startIndexSearch = j+1;
            do {                
                //je suis sur un arbre, on cherche le prochain arbre a droite de cette ligne
                // let endLine = t[i].join('').substring(j+1);
                // console.log(endLine);
                // console.log(endLine.split(''));
                //index prochain arbre relatif
                let indexNextTree = t[i].join('').indexOf(c_arbre, startIndexSearch)
                // console.log(indexNextTree);
                if (indexNextTree == -1){
                    //console.log('Pas de prochain arbre sur la ligne');
                    endFlag = 'X';
                    continue;
                }
                startIndexSearch = indexNextTree + 1;
                //pour avoir l'index global
                // indexNextTree += j + 1;
                let lenSide = indexNextTree - j;
                // console.log('Arbre trouvé à ',i,'/',j,'le prochain arbre est à l\'index',indexNextTree);
                //console.log('Le prochain arbre est à l\'index',indexNextTree);
                if (i + lenSide >= height ){
                    //console.log('i + lenSide >= height ',i,lenSide);
                    continue;
                }
                if (j + lenSide >= width) {
                    //console.log('j + lenSide >= width', j, lenSide);
                    continue;
                }
                if  (   t[i + lenSide][j] != c_arbre || 
                        t[i][j + lenSide] != c_arbre ||
                        t[i + lenSide][j + lenSide] != c_arbre
                    ) {
                        //console.log('Pas carré');
                        continue;
                    }
                //console.log('arbre compté !');
                result++;
            } while (endFlag == '');
        }
    }

    return result;
}

function part_two(t) {
    let result = 0;

    //get dimension
    const width = t[0].length;
    const height = t.length;
    //console.log('anaylse du tableau de',width, 'sur', height)

    //pour chaque arbre, je vais chercher s'il fait partie d'un losange en tant que coin haut gauche
    //idée : retenir sa position, et pour chaque arbre a sa droite/bas, ca me donne sa longueur de côté
    for (let i = 0; i < height; i++) {
        for (let j = 0; j < width; j++) {
            if (t[i][j] != c_arbre) {
                continue;
            }
            // console.log('Arbre trouvé à ', i, '/', j);
            let endFlag = '';
            let startIndexSearch = j + 1;
            let startLine = i;
            do {
                //je suis sur un arbre, on cherche le prochain arbre a droite de cette ligne
                // let endLine = t[i].join('').substring(j+1);
                // console.log(endLine);
                // console.log(endLine.split(''));
                //index prochain arbre relatif
                let indexNextTree = t[startLine].join('').indexOf(c_arbre, startIndexSearch)
                // console.log(indexNextTree);
                if (indexNextTree == -1) {
                    //console.log('Pas de prochain arbre sur la ligne');
                    startIndexSearch = j + 1;
                    startLine++;
                    if (startLine >= height){
                        endFlag = 'X';
                    }
                    continue;
                }
                startIndexSearch = indexNextTree + 1;
                // console.log('Le prochain arbre est à l\'index', startLine,'/',indexNextTree);

                let dH = startLine - i;
                let dW = indexNextTree - j;
                // console.log('dH',dH,'dW',dW);
                const coordAttendu = {
                    "B":[i+dH,j+dW],
                    "C":[i+(dH+dW),j+(dW-dH)],
                    "D": [i + dW, j - dH]
                }
                for (let e of Object.values(coordAttendu)){
                    e.push(t[e[0]]?.[e[1]] || '')
                }
                // coordAttendu['B'].push(t[coordAttendu['B'][0]][coordAttendu['B'][1]])
                // logTables(coordAttendu);
                if(Object.values(coordAttendu).findIndex(e=>e[2] != c_arbre) == -1){
                    //console.log('arbre compté !');
                    result++;
                }
                // if (i + lenSide >= height) {
                //     //console.log('i + lenSide >= height ',i,lenSide);
                //     continue;
                // }
                // if (j + lenSide >= width) {
                //     //console.log('j + lenSide >= width', j, lenSide);
                //     continue;
                // }
                // if (t[i + lenSide][j] != c_arbre ||
                //     t[i][j + lenSide] != c_arbre ||
                //     t[i + lenSide][j + lenSide] != c_arbre
                // ) {
                //     //console.log('Pas carré');
                //     continue;
                // }
                // //console.log('arbre compté !');
                // result++;
            } while (endFlag == '');
        }
    }

    return result;
}

function testP1() {
    // nameFile: result
    const testFiles = {
        'input_test_1': 1,
        'input_test_2': 2,
        'input_test_3': 5,
        'input_test_4': 30
    }
    for (const [key, val] of Object.entries(testFiles)) {

        tools.readFileSync(require('path').resolve(__dirname, key))
            .then((data) => {
                console.log('');
                console.log('test du fichier', key, 'attendu =>', val)
                let t = data.split('\r\n');
                let res = 0;
                console.time('P1');
                console.log('Partie 1 :>> ', res = part_one(t.map(e => e.split(''))));
                console.timeEnd('P1');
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

function testP2() {
    // nameFile: result
    const testFiles = {
        'input_test_p2_2': 1,
        'input_test_p2_1': 1,
        'input_test_p2_3': 5,
        'input_test_p2_4': 196,
        'input_test_p2_5': 6,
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
