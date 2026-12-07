const tools = require('../General/tools');

let bLog = true; let sFileInput = 'input'; let bFile = false;
bFile = true;
bLog = false;
// sFileInput = 'input_test';
let sTestP1 = false;
let sTestP2 = false;
// sTestP1 = true;
// sTestP2 = true;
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
            let t = data.split('\r\n');
            // console.time('P1');
            // console.log('Partie 1 :>> ',part_one(t));
            // console.timeEnd('P1');
            // if (bFile && stdFile != '' && stdFile != undefined){
            //     console.log('File written')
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
    let result = 0;
    let oLight = {};

    //assignation des lights entre elles
    for(let line of t){
        let splitted  = line.split('-');
        let mainLight = splitted[0];
        let subLights = splitted[1].split(',');
        for (let subLight of subLights){
            if (!oLight[String(mainLight)]){
                oLight[String(mainLight)] = {};
            }
            if (!oLight[String(subLight)]) {
                oLight[String(subLight)] = {};
            }
            oLight[String(mainLight)][String(subLight)] = true;
            oLight[String(subLight)][String(mainLight)] = true;
            // oLight[String(mainLight)][String(sublight)] = true;
            // if (!oLight[String(sublight)][String(mainLight)]){
            //     oLight[String(sublight)][String(mainLight)]  = {};
            // }
            // oLight[String(sublight)][String(mainLight)] = true;
        }
    }
    // let idLight = -1;
    // let nbConnected = -1;
    let nbConnections = {
        '2':{ 'cnt' :0,angles:[] },
        '3':{ 'cnt' :0,sides:[] },
        '4':{ 'cnt' :0 }
    };
    for(let [key,val] of Object.entries(oLight)){
        let len = Object.values(val).length;
        nbConnections[String(len)].cnt += 1;
        if (String(len) == 2){
            nbConnections[String(len)].angles.push(key)
        } else if (String(len) == 3) {
            nbConnections[String(len)].sides.push(key)
        }
        // oLight[key].attachedTo = len;
        // if (len > nbConnected){
        //     nbConnected = len;
        //     idLight = key;
        // }
    }
    stdFile = JSON.stringify(oLight,null,2);
    console.log('nbConnections',nbConnections);
    let nbToDo = Math.ceil((nbConnections['2'].cnt / 4 + (nbConnections['3'].cnt / 4)) / 2);
    console.log('Nb Div', nbToDo);
    //prendre un des 4 angles au hasard
    // let node = nbConnections['2'].angles[Math.round(Math.random()*3)];
    let node = nbConnections['2'].angles[1];
    let oldNodes = [];
    console.log('Angle de départ',node);
    for (let i = 1; i <= nbToDo;i++){
        //delete les anciennes nodes :
        if (oldNodes.length == 2){
            delete oLight[node][oldNodes[0]];
            delete oLight[node][oldNodes[1]];
            oldNodes = [];
        }
        //trouver la node qui a en commun la node en cours
        let keys = Object.keys(oLight[node]);
        let nodeOne = keys[0];
        let nodeTwo = keys[1];
        console.log('Node:', node, Object.keys(oLight[node]))
        console.log('Nodes', nodeOne, Object.keys(oLight[nodeOne]), nodeTwo, Object.keys(oLight[nodeTwo]));
        oldNodes.push(nodeOne);
        oldNodes.push(nodeTwo);
        const commonValue = Object.keys(oLight[nodeOne]).filter(value => value != node && Object.keys(oLight[nodeTwo]).includes(value));
        node = commonValue[0];
        // if(i==1){
        //     //premiere node
        //     nodeOne = 
        // }
        //pour chaque node
    }
    return node;
}

function part_two(t) {
    let result = 0;
    let oLight = {};

    //assignation des lights entre elles
    for (let line of t) {
        let splitted = line.split('-');
        let mainLight = splitted[0];
        let subLights = splitted[1].split(',');
        for (let subLight of subLights) {
            if (!oLight[String(mainLight)]) {
                oLight[String(mainLight)] = {};
            }
            if (!oLight[String(subLight)]) {
                oLight[String(subLight)] = {};
            }
            oLight[String(mainLight)][String(subLight)] = true;
            oLight[String(subLight)][String(mainLight)] = true;
        }
    }

    let nbConnections = {
        '2': { 'cnt': 0, angles: [] },
        '3': { 'cnt': 0, sides: [] },
        '4': { 'cnt': 0 }
    };

    for (let [key, val] of Object.entries(oLight)) {
        let len = Object.values(val).length;
        nbConnections[String(len)].cnt += 1;
        if (String(len) == 2) {
            nbConnections[String(len)].angles.push(key)
        } else if (String(len) == 3) {
            nbConnections[String(len)].sides.push(key)
        }
    }

    console.log(oLight);
    console.log(nbConnections);
    

    //préparer le tableau final
    //init à vide de toutes les cases
    const tFinalTab = [];
    const lenSide = (nbConnections['2'].cnt / 4 + (nbConnections['3'].cnt / 4));
    for (let i = 0; i <= lenSide;i++){
        tFinalTab[i] = [];
        for (let j = 0; j <= lenSide; j++) {
            tFinalTab[i].push('');
        }
    }

    const x = '2026';
    const currentCoord = {
        "p1": {"x":"","y":""},
        "p2": {"x":"","y":""},
        "p3": {"x":"","y":""},
        "px":{"x":"","y":""}
    }

    const parameters = {
        "angle":2,
        "transposition":false
    }

    //commencer par un angle
    tFinalTab[0][0] = nbConnections['2'].angles[parameters.angle];
    //puis faire tous les bords haut
    //pour l'instant pas de contrainte, on choisit parmis les deux nodes touches par notre angles
    let node = tFinalTab[0][0];
    let oldNode = '';
    
    //en haut
    for (let side = 1; side <= lenSide;side++){
        //on revient sur un angle
        if(side == lenSide){
            tFinalTab[0][side] = Object.keys(oLight[node]).filter(value => nbConnections['2'].angles.includes(value))[0];
        } else {
            // on est sur un côté

            // const commonValue = Object.keys(oLight[nodeOne]).filter(value => value != node && Object.keys(oLight[nodeTwo]).includes(value));
            let filtered = Object.keys(oLight[node]).filter(value => nbConnections['3'].sides.includes(value));
            // const randomIdSide = Math.round(Math.random() * ( filtered.length - 1) );
            const randomIdSide = 0;
            console.log(filtered, randomIdSide);
            tFinalTab[0][side] = filtered[randomIdSide];
        }
        oldNode = node;
        node = tFinalTab[0][side];
        delete oLight[node][oldNode];
        delete oLight[oldNode][node];

        if (["1", "2", "3",x].includes(node)) {
            let key = "p" + node;
            if(node ==x){
                key = 'px';
            }
            currentCoord[key].x = 0;
            currentCoord[key].y = side;
        }
    }
    if (bLog) {
        console.log('FIN HAUT');
        logTables(tFinalTab);
        console.log(oLight);
        console.log('------------------------------');
    }

    //a gauche
    node = tFinalTab[0][0];
    for (let side = 1; side <= lenSide; side++) {
        //on revient sur un angle
        if (side == lenSide) {
            tFinalTab[side][0] = Object.keys(oLight[node]).filter(value => nbConnections['2'].angles.includes(value))[0];
        } else {
            // on est sur un côté
            tFinalTab[side][0] = Object.keys(oLight[node]).filter(value => nbConnections['3'].sides.includes(value))[0];
        }
        oldNode = node;
        node = tFinalTab[side][0];
        delete oLight[node][oldNode];
        delete oLight[oldNode][node];

        if (["1", "2", "3",x].includes(node)) {
            let key = "p" + node;
            if(node ==x){
                key = 'px';
            }
            currentCoord[key].x = side
            currentCoord[key].y = 0;
        }
    }
    if (bLog) {
        console.log('FIN GAUCHE');
        logTables(tFinalTab);
        console.log(oLight);
        console.log('------------------------------');
    }
    
    //en bas
    node = tFinalTab[lenSide][0];
    for (let side = 1; side <= lenSide; side++) {
        console.log('BAS NODE', tFinalTab[lenSide][lenSide],'toto')
        //on revient sur un angle
        if (side == lenSide) {
            tFinalTab[lenSide][side] = Object.keys(oLight[node]).filter(value => nbConnections['2'].angles.includes(value))[0];
        } else {
            // on est sur un côté

            // const commonValue = Object.keys(oLight[nodeOne]).filter(value => value != node && Object.keys(oLight[nodeTwo]).includes(value));
            tFinalTab[lenSide][side] = Object.keys(oLight[node]).filter(value => nbConnections['3'].sides.includes(value))[0];
        }
        oldNode = node;
        node = tFinalTab[lenSide][side];
        delete oLight[node][oldNode];
        delete oLight[oldNode][node];

        if (["1", "2", "3",x].includes(node)) {
            console.log('FOUND',node)
            let key = "p" + node;
            if(node ==x){
                key = 'px';
            }
            currentCoord[key].x = lenSide
            currentCoord[key].y = side;
        }
    }
    if (bLog) {
        console.log('FIN BAS');
        logTables(tFinalTab);
        console.log(oLight);
        console.log('------------------------------');
    }


    //a droite
    node = tFinalTab[0][lenSide];
    for (let side = 1; side <= lenSide; side++) {
        //on revient sur un angle
        if (side == lenSide) {
            tFinalTab[side][lenSide] = Object.keys(oLight[node]).filter(value => nbConnections['2'].angles.includes(value))[0];
        } else {
            // on est sur un côté
            tFinalTab[side][lenSide] = Object.keys(oLight[node]).filter(value => nbConnections['3'].sides.includes(value))[0];
        }
        oldNode = node;
        node = tFinalTab[side][lenSide];
        delete oLight[node][oldNode];
        delete oLight[oldNode][node];

        if (["1", "2", "3",x].includes(node)) {
            let key = "p" + node;
            if(node ==x){
                key = 'px';
            }
            currentCoord[key].x = side
            currentCoord[key].y = lenSide;
        }
    }
    if (bLog) {
        console.log('FIN DROITE');
        logTables(tFinalTab);
        console.log(oLight);
        console.log('------------------------------');
    }


    //intérieur, il suffit finalement de regarder le nombre juste au dessus et il n'y a qu'une possibilité
    currentNode = '';
    oldNode = '';
    //pour chaque ligne
    for (let row = 1; row <= lenSide - 1; row++) {
        for (let col = 1; col <= lenSide - 1; col++) {
            // console.log(oLight);
            let nodeUp = tFinalTab[row-1][col];
            let nodeLeft = tFinalTab[row][col-1];
            let nodeRight = tFinalTab[row][col+1];
            console.log('row',row,'col',col,'nodeUp',nodeUp,'nodeLeft',nodeLeft)
            currentNode = Object.keys(oLight[nodeUp])[0];
            tFinalTab[row][col] = currentNode
            //je nettoie l'entrée de la node du dessus
            delete oLight[nodeUp][currentNode];
            //je nettoie l'entrée de la node de gauche
            delete oLight[nodeLeft][currentNode];
            //je nettoie la current node
            delete oLight[currentNode][nodeUp];
            delete oLight[currentNode][nodeLeft];
            if (oldNode != '') {
                //je nettoie également la node precedemment placé
                delete oLight[currentNode][oldNode];
                delete oLight[oldNode][currentNode];
            }
            if (nodeRight != '') {
                //on est sur la derniere colonne a remplir, il faut donc également nettoyer cette paire
                delete oLight[currentNode][nodeRight];
                delete oLight[nodeRight][currentNode];
            }
            oldNode = nodeLeft;
            
            if (["1", "2", "3",x].includes(currentNode)) {
                let key = "p" + currentNode;
                if (currentNode == x){
                    key = 'px';
                }
                // currentCoord[key] = [row,col];
                currentCoord[key].x = row;
                currentCoord[key].y = col;
            }
        }
        //je nettoie également la node precedemment placé
        delete oLight[currentNode][oldNode];
    }
    //transpose tab
    //tFinalTab[0].map((_, colIndex) => tFinalTab.map(row => row[colIndex]));
    // logTables(tFinalTab);
    // logTables(tFinalTab[0].map((_, colIndex) => tFinalTab.map(row => row[colIndex])));
    console.log(currentCoord);
    if (parameters.transposition){
        stdFile = [...tFinalTab[0].map((_, colIndex) => tFinalTab.map(row => row[colIndex]))].map(row => row.join(',')).join('\r\n');
    } else {
        stdFile = [...tFinalTab].map(row => row.join(',')).join('\r\n');
    }
    //après je copie output.txt dans excel, et je regarde les coordonnes relatives
    //pas envie de m'emmerder a calculer un vecteur entre les points 1,2,3, voir s'il faut transposer etc pour retrouver celles de 2026
    //allez motivation

    const coordAttendu={
        "p1":{
            "x":47,
            "y":30
        },
        "p2":{"x":29,
            "y":59
        }
    };

    //De 1 à 2
    //attendu : 
    let vecteurAttendu = [coordAttendu.p2.x - coordAttendu.p1.x, coordAttendu.p2.y - coordAttendu.p1.y];
    console.log('Attendu : 1->2', vecteurAttendu)

    //obtenu  : 
    let vecteurObtenu = [currentCoord['p2'].x - currentCoord['p1'].x, currentCoord['p2'].y - currentCoord['p1'].y];
    console.log('Obtenu  : 1->2', vecteurObtenu)

    //de 1 à x
    //vecteur brut de X :
    let vecteurBrut = [currentCoord['px'].x - currentCoord['p1'].x, currentCoord['px'].y - currentCoord['p1'].y];
    console.log('Brut    : 1->x', vecteurBrut)

    let vecteurFinal = [];
    //le x du vecteur final
    //cas bonne orientation
    if (vecteurAttendu[0] == vecteurObtenu[0] && vecteurAttendu[1] == vecteurObtenu[1] ){
        vecteurFinal = [...vecteurBrut];
    } else if (vecteurAttendu[0] == -vecteurObtenu[0] && vecteurAttendu[1] == vecteurObtenu[1] ){
        vecteurFinal.push(vecteurBrut[0]);
        vecteurFinal.push(vecteurBrut[1]);
    } else if (vecteurAttendu[0] == vecteurObtenu[0] && vecteurAttendu[1] == -vecteurObtenu[1]) {
        vecteurFinal.push(vecteurBrut[0]);
        vecteurFinal.push(-vecteurBrut[1]);
    } else if (vecteurAttendu[0] == -vecteurObtenu[0] && vecteurAttendu[1] == -vecteurObtenu[1]) {
        vecteurFinal.push(-vecteurBrut[0]);
        vecteurFinal.push(-vecteurBrut[1]);
    } else if (vecteurAttendu[0] == vecteurObtenu[1] && vecteurAttendu[1] == vecteurObtenu[0]) {
        vecteurFinal.push(vecteurBrut[1]);
        vecteurFinal.push(vecteurBrut[0]);
    } else if (vecteurAttendu[0] == -vecteurObtenu[1] && vecteurAttendu[1] == vecteurObtenu[0]) {
        vecteurFinal.push(-vecteurBrut[1]);
        vecteurFinal.push(vecteurBrut[0]);
    } else if (vecteurAttendu[0] == vecteurObtenu[1] && vecteurAttendu[1] == -vecteurObtenu[0]) {
        vecteurFinal.push(vecteurBrut[1]);
        vecteurFinal.push(-vecteurBrut[0]);
    } else if (vecteurAttendu[0] == -vecteurObtenu[1] && vecteurAttendu[1] == -vecteurObtenu[0]) {
        vecteurFinal.push(-vecteurBrut[1]);
        vecteurFinal.push(-vecteurBrut[0]);
    }
    console.log('Final   : 1->x', vecteurFinal)

    //reel

    return [coordAttendu.p1.x + vecteurFinal[0], coordAttendu.p1.y + vecteurFinal[1]];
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
        'input_test':6,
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
                if (bFile && stdFile != '' && stdFile != undefined) {
                    console.log('File written')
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
                console.log('Partie 2 :>> ', res = part_two(t));
                console.timeEnd('P2');
                if (res == val) {
                    console.log('Fichier OK !', res, val);
                } else {
                    console.error('!!!!!!!!!!Fichier nOK', res, val);
                }
                if (bFile && stdFile != '' && stdFile != undefined) {
                    console.log('File written')
                    tools.writeFileSync("./output.txt", stdFile);
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }
}

main();
