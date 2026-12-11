const tools = require('../General/tools');

let bLog = true; let sFileInput = 'input'; let bFile = false;
bFile = true;
// bLog = false;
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
            // let [oPoints,res] = part_one(t);
            // console.log('Partie 1 :>> ', res);
            // console.timeEnd('P1');

            // if (bFile && stdFile != '' && stdFile != undefined) {
            //     console.log('File written')
            //     tools.writeFileSync("./output.txt", stdFile);
            // }

            stdFile = '';
            try {
                console.time('P2');
                console.log('Partie 2 :>> ', pivot_gauss(t));
                console.timeEnd('P2');
                
            } catch (error) {
                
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

function part_one(t) {
    let result = 0;

    //on parcours toutes les instructions pour les mapper par points
    const oPoints = {};
    let instrX = '';
    for(let instr of t){
        let splitted = instr.split(' ');
        let letter = splitted[0];
        // oPoints[letter] = {
        //     "x":-1,
        //     "y":-1,
        //     "solved":false,
        //     "instruction":instr
        // }
        add_instr(oPoints, letter, instr);
        // //pour la partie 2, je dois aussi trouver X, mais qui n'est pas forcement en premiere position
        // const regex = /^X | X$/gm;
        // if (instr.match(regex)){
        //     instrX = instr;
        // }
    }

    // //si X pas déjà mappé, le mapper depuis l'instruction
    // if(!oPoints['X']){
    //     //si on arrive ici, c'est que X n'a pas une instruction propre mais une instruction relative à une autre
    //     oPoints['X'] = {
    //         "x": -1,
    //         "y": -1,
    //         "solved": false,
    //         "instruction": instrX
    //     }
    //     //je pourrais résoudre ici mais je le fait partie 2 pour rester cohérent avec l'advent
    // }

    //fonction récursive
    solve("SHOVEL", oPoints);

    stdFile = JSON.stringify(oPoints,null,2);

    // console.log(points);
    return [oPoints,JSON.stringify({ "x": oPoints['SHOVEL'].x, "y": oPoints['SHOVEL'].y})];
}
let i = 0;

function solve(letter,oPoints,fromLetters=[],tHier=[1]){
    // if(i>=40000){
    //     return;
    // }
    i++;
    let depth = fromLetters.length;
    let hierarchy = tHier.join('.')
    let pathFrom = fromLetters.reverse().join('/');
    //lettre sans instruction
    if (!oPoints[letter]) {
        console.log('\t❌ SKIPPED BECAUSE',letter,'DOESNT EXIST')
        return;
    }

    console.log(depth, "- 🎯 Try to solve", letter, '(', oPoints[letter].instruction.length, 'instr )', 'from', pathFrom);

    if (oPoints[letter].solved) {
        console.log('\t❌ SKIPPED BECAUSE ALREADY SOLVED')
        return;
    }
    if (oPoints[letter].tPaths.includes(pathFrom)){
        console.log('\t❌ SKIPPED BECAUSE PATH ALREADY TESTED')
        //on a déjà testé ce chemin, donc on passe ?
        return;
    }
    if (oPoints[letter].alreadyTried) {
        console.log('\t❌ SKIPPED BECAUSE',letter,'ALREADY TRIED');
        //on a déjà testé ce chemin, donc on passe ?
        return;
        
    }
    oPoints[letter].tPaths.push(pathFrom);
    oPoints[letter].alreadyTried = true;

    //Point pas solved, on résoud l'instruction
    let h = 0;
    let bSkiped = false;
    for (let instr of oPoints[letter].instruction){
        if ( bSkiped ){
            // h--;
            bSkiped = false;
        }
        h++;
        console.log('\t', depth+'.'+h,'- W/ instr',instr)
        // let splitted = oPoints[letter].instruction.split(' ');
        let splitted = instr.split(' ');
        if (String(instr).includes('is at')) {
            let [x, y] = splitted[3].split(',').map(Number)
            oPoints[letter].x = x;
            oPoints[letter].y = y;
        } else if (String(instr).includes('is between')) {
            let btw1 = splitted[3];
            let btw2 = splitted[5];

            //si on vient de la lettre demandé, ca fera une récursivité infinie (dans le cas d'une transposition)
            //RG is +1,+1 from X
            //RG non encore résolu, mais je cherche X
            //==> X is -1,-1 from RG .. pas possible car RG en cours de résolution
            //ca sous entend que X aura une autre instruction solvable
            if (fromLetters.includes(btw1) || fromLetters.includes(btw2)) {
                console.log('\t❌ SKIPPED BECAUSE DEPENDANCY IN FROM PATH');
                bSkiped = true;
                continue;
            }

            if(!oPoints[btw1].solved){
                solve(btw1, oPoints,[...fromLetters,letter],[...tHier,h]);
            }
            if (!oPoints[btw2].solved) {
                solve(btw2, oPoints, [...fromLetters,letter],[...tHier,h]);
            }

            if (!oPoints[btw1].solved || !oPoints[btw2].solved) {
                console.log('\t❌ SKIPPED BECAUSE', btw1, 'solved:', oPoints[btw1].solved, 'or', btw2, oPoints[btw2].solved);
                bSkiped = true;
                continue;
            }
            
            oPoints[letter].x = (oPoints[btw1].x + oPoints[btw2].x) / 2
            oPoints[letter].y = (oPoints[btw1].y + oPoints[btw2].y) / 2;
        } else if (String(instr).includes(' from ')) {

            let lFromLetter = splitted[4];

            if (fromLetters.includes(lFromLetter)) {
                console.log('\t❌ SKIPPED BECAUSE DEPENDANCY IN FROM PATH');
                bSkiped = true;
                continue;
            }

            solve(lFromLetter, oPoints, [...fromLetters,letter],[...tHier,h]);

            if (!oPoints[lFromLetter].solved) {
                console.log('\t❌ SKIPPED BECAUSE', lFromLetter, 'solved:', oPoints[lFromLetter].solved);
                bSkiped = true;
                continue;
            }

            let [fromX,fromY] = splitted[2].split(',');
            let iFromX = parseInt(fromX.substring(1));
            let iFromY = parseInt(fromY.substring(1));
            if (fromX[0] == '-'){
                iFromX *= -1;
            }
            if (fromY[0] == '-') {
                iFromY *= -1;
            }
            oPoints[letter].x = oPoints[lFromLetter].x + iFromX;
            oPoints[letter].y = oPoints[lFromLetter].y + iFromY;
        } else if (String(instr).includes('add to')) {
            //FS is 2*FS add to -1*RB
            let [multi1,pt1] = splitted[2].split('*');
            let [multi2,pt2] = splitted[5].split('*');


            if (fromLetters.includes(pt1) || fromLetters.includes(pt2)) {
                console.log('\t❌ SKIPPED BECAUSE DEPENDANCY IN FROM PATH');
                bSkiped = true;
                continue;
            }

            solve(pt1, oPoints, [...fromLetters,letter],[...tHier,h]);
            solve(pt2, oPoints, [...fromLetters,letter],[...tHier,h]);
            if (!oPoints[pt1].solved || !oPoints[pt2].solved) {
                console.log('\t❌ SKIPPED BECAUSE', pt1, ' solved: ', oPoints[pt1].solved, 'or', pt2, oPoints[pt2].solved);
                bSkiped = true;
                continue;
            }

            // console.log('add to', multi1, pt1, multi2, pt2);
            oPoints[letter].x = oPoints[pt1].x * multi1 + oPoints[pt2].x * multi2;
            oPoints[letter].y = oPoints[pt1].y * multi1 + oPoints[pt2].y * multi2;
        }
        console.log(depth,"- ✔️ Solved",letter,"with x:", oPoints[letter].x, ", y:",oPoints[letter].y)
        oPoints[letter].solved = true;
        break;
    }
    return;
}

function transpose_instruction(letter,oldInstr){
        
        let splitted = oldInstr.split(' ');
        let newInstr = '';
        if (String(oldInstr).includes('is between')) {
            let baseLetter = splitted[0];
            let btw1 = splitted[3];
            let btw2 = splitted[5];
            let otherLetter = btw1 == letter ? btw2 : btw1;
            //exemple A is between X and B ==> X is 2*A add to -1*B
            newInstr = [letter, ' is 2*', baseLetter, ' add to -1*', otherLetter].join('');

        } else {
            //relative ==> inverser les lettres, et les signes de la relativité ==> B is from -1,-2 de X ==> X est à 1,2 de B
            let fromLetter = splitted[0];
            let [fromX, fromY] = splitted[2].split(',');
            let iFromX = parseInt(fromX.substring(1));
            let iFromY = parseInt(fromY.substring(1));
            //mettre le signe trouvé dans l'instruction
            if (fromX[0] == '-') {
                iFromX *= -1;
            }
            if (fromY[0] == '-') {
                iFromY *= -1;
            }
            //inverser le signe
            iFromX *= -1;
            iFromY *= -1;
            if (iFromX>=0){
                iFromX = '+'.concat(iFromX);
            } else {
                iFromX = iFromX.toString();
            }
            if (iFromY >= 0) {
                iFromY = '+'.concat(iFromY);
            } else {
                iFromY = iFromY.toString();
            }
            //HWM is -241, +39 from FGPNCN
            newInstr = [letter,' is ', iFromX, ',', iFromY, ' from ', fromLetter].join('');
        }
        // console.log(letter,'/',oldInstr,'/',newInstr);
        return newInstr;
}

function part_two(t) {
    let result = 0;
    const oPoints = {};
    for (let instr of t) {
        let splitted = instr.split(' ');
        let letter = splitted[0];
        add_instr_bis(oPoints,letter,instr);
        //enregistrer les instructions pour les points cible, au cas ou il faille les transposer
        if (String(instr).includes('is between')) {
            let btw1 = splitted[3];
            let btw2 = splitted[5];

            add_instr_bis(oPoints, btw1, transpose_instruction(btw1,instr));
            add_instr_bis(oPoints, btw2, transpose_instruction(btw2,instr));
        } else if (String(instr).includes(' from ')) {
            //FG is +0,-0 from C
            let fromLetter = splitted[4];
            // console.log('Transpo:',fromLetter, instr,"=>", transpose_instruction(fromLetter, instr));
            add_instr_bis(oPoints, fromLetter, transpose_instruction(fromLetter,instr));
        }
    }
    
    oPoints['X'].coord = get_equation(1,0,1,0);

    let bChange = false;
    let bFound = false;
    do {
        console.log('-'.repeat('20'))
        console.log('Tour de DOWHILE')
        console.log('-'.repeat('20'))
        bChange = false;
        for (let letter of Object.keys(oPoints)){
            if(letter == 'X'){
                continue;
            }
            
            for (let instr of oPoints[letter].tInstructions) {
                console.log('\tW/ instr', instr)

                let splitted = instr.split(' ');
                if (String(instr).includes('is at')) {
                    let [x, y] = splitted[3].split(',').map(Number)
                    if (oPoints[letter].coord == null ){
                        oPoints[letter].coord = get_equation(0, x, 0, y);

                        bChange = true;
                        //pour virer l'instruction que l'on vient de traiter
                        oPoints[letter].tInstructions = oPoints[letter].tInstructions.filter(e => { return e != instr });
                    }
                } else if (String(instr).includes('is between')) {
                    let btw1 = splitted[3];
                    let btw2 = splitted[5];
                    if ((oPoints[btw1].coord == null && oPoints[btw1].tEquations.length == 0) || (oPoints[btw2].coord == null && oPoints[btw2].tEquations.length == 0)){
                        continue;
                    }

                    let eq1 = oPoints[btw1].coord || oPoints[btw1].tEquations[0];
                    let eq2 = oPoints[btw2].coord || oPoints[btw2].tEquations[0];

                    // oPoints[letter].tEquations.push(get_equation(
                    //     ( oPoints[btw1].coord.x.a + oPoints[btw2].coord.x.a ) / 2,  //ax
                    //     ( oPoints[btw1].coord.x.b + oPoints[btw2].coord.x.b ) / 2,  //bx
                    //     ( oPoints[btw1].coord.y.a + oPoints[btw2].coord.y.a ) / 2,  //ay
                    //     ( oPoints[btw1].coord.y.b + oPoints[btw2].coord.y.b ) / 2   //by
                    // ));

                    oPoints[letter].tEquations.push(get_equation(
                        (eq1.x.a + eq2.x.a) / 2,  //ax
                        (eq1.x.b + eq2.x.b) / 2,  //bx
                        (eq1.y.a + eq2.y.a) / 2,  //ay
                        (eq1.y.b + eq2.y.b) / 2   //by
                    ));
                    bChange = true;
                    //pour virer l'instruction que l'on vient de traiter
                    oPoints[letter].tInstructions = oPoints[letter].tInstructions.filter(e => { return e != instr });
                    
                } else if (String(instr).includes(' from ')) {

                    let fromLetter = splitted[4];
                    if (oPoints[fromLetter].coord == null && oPoints[fromLetter].tEquations.length == 0) {
                        continue;
                    }

                    let eq1 = oPoints[fromLetter].coord || oPoints[fromLetter].tEquations[0];

                    let [fromX, fromY] = splitted[2].split(',').map(e => parseInt(e));

                    // oPoints[letter].tEquations.push( get_equation(
                    //     oPoints[fromLetter].coord.x.a,
                    //     oPoints[fromLetter].coord.x.b + fromX,
                    //     oPoints[fromLetter].coord.y.a,
                    //     oPoints[fromLetter].coord.y.b + fromY
                    // ));
                    oPoints[letter].tEquations.push(get_equation(
                       eq1.x.a,
                       eq1.x.b + fromX,
                       eq1.y.a,
                       eq1.y.b + fromY
                    ));
                    bChange = true;
                    //pour virer l'instruction que l'on vient de traiter
                    oPoints[letter].tInstructions = oPoints[letter].tInstructions.filter(e => { return e != instr });

                } else if (String(instr).includes('add to')) {
                        //FS is 2*FS add to -1*RB
                        let [multi1, pt1] = splitted[2].split('*');
                        let [multi2, pt2] = splitted[5].split('*');

                    if ((oPoints[pt1].coord == null && oPoints[pt1].tEquations.length == 0) || (oPoints[pt2].coord == null && oPoints[pt2].tEquations.length == 0)) {
                        continue;
                    }
                    let eq1 = oPoints[pt1].coord || oPoints[pt1].tEquations[0];
                    let eq2 = oPoints[pt2].coord || oPoints[pt2].tEquations[0];

                    // oPoints[letter].tEquations.push(get_equation(
                    //     oPoints[pt1].x.a * multi1 + oPoints[pt2].x.a * multi2,  //ax
                    //     oPoints[pt1].x.b * multi1 + oPoints[pt2].x.b * multi2,  //bx
                    //     oPoints[pt1].y.a * multi1 + oPoints[pt2].y.a * multi2,  //ay
                    //     oPoints[pt1].y.b * multi1 + oPoints[pt2].y.b * multi2   //by
                    // ));
                    oPoints[letter].tEquations.push(get_equation(
                        eq1.x.a * multi1 + eq2.x.a * multi2,  //ax
                        eq1.x.b * multi1 + eq2.x.b * multi2,  //bx
                        eq1.y.a * multi1 + eq2.y.a * multi2,  //ay
                        eq1.y.b * multi1 + eq2.y.b * multi2   //by
                    ));

                    bChange = true;
                    //pour virer l'instruction que l'on vient de traiter
                    oPoints[letter].tInstructions = oPoints[letter].tInstructions.filter(e => { return e != instr });
                }

                if (oPoints[letter].coord == null) {
                    //a-t-on une valeur pour le point ?
                    for (let equation of oPoints[letter].tEquations) {
                        if (equation.x.a == 0 && equation.y.a == 0) {
                            //alors j'ai la coordonée
                            oPoints[letter].coord = JSON.parse(JSON.stringify(equation));
                            break;
                        }
                    }
                }

                let eqForCompute = oPoints[letter].tEquations.filter(e => e.x.a != 0);

                if (eqForCompute.length >= 1 && oPoints[letter].coord != null) {
                    let eq1 = oPoints[letter].coord;
                    let eq2 = eqForCompute[0];

                    //si une des deux a un coeff et l'autre non, on peut calculer
                    if (eq1.x.a == 0 && eq2.x.a != 0) {
                        oPoints['X'].coord.x.a = 0;
                        oPoints['X'].coord.y.a = 0;
                        oPoints['X'].coord.x.b = ( eq2.x.b - eq1.x.b ) / ( eq1.x.a - eq2.x.a );
                        oPoints['X'].coord.y.b = (eq2.y.b - eq1.y.b) / (eq1.y.a - eq2.y.a);
                        bFound = true;
                    }
                    // if (eq2.x.a == 0 && eq1.x.a != 0) {
                    //     oPoints['X'].coord.x.a = 0;
                    //     oPoints['X'].coord.y.a = 0;
                    //     oPoints['X'].coord.x.b = ( eq1.x.b - eq2.x.b ) / ( eq2.x.a - eq1.x.a );
                    //     oPoints['X'].coord.y.b = ( eq1.y.b - eq2.y.b ) / ( eq2.y.a - eq1.y.a );
                    //     bFound = true;
                    // }
                    console.log('STOP AT THANKS TO LETTER', letter);
                    console.log(eq1,eq2);
                    break;
                    if(bFound){
                    }
                }
                // if (oPoints[letter].tEquations.length >= 2) {
                //     let eq1;
                //     let eq2;
                //     for (let equation of oPoints[letter].tEquations) {
                //         if (equation.x.a == 0 && equation.y.a == 0) {
                //             //alors j'ai la coordonée
                //             oPoints[letter].coord = JSON.parse(JSON.stringify(equation));
                //             break;
                //         }
                //         console.log(letter, oldEq, equation);
                //         if (oldEq != null && oldEq.x.a != equation.x.a) {
                //             //alors on a une equation soluble ?
                //             console.log(letter, oldEq, equation);
                //         }
                //         oldEq = equation;
                //     }
                // }
            }
            if (bFound) {
                break;
            }
        }
        
    } while (bChange && !bFound);

    stdFile = JSON.stringify(oPoints, null, 2);
    return JSON.stringify({ "x": oPoints['X'].coord.x.b, "y": oPoints['X'].coord.y.b });
}

function pivot_gauss(t) {
    let result = 0;
    const tLineGauss = [];

    //initialisation du tableau de gauss
    for (let instr of t) {
        tLineGauss.push(instr_to_gauss(instr));        
    }

    let bOver = false;
    let cnt = 0;
    let oX = {};
    do {
        cnt++;
        //trier le tableau selon le nombre croissant de coefficient
        tLineGauss.sort((a, z) => Object.keys(a.coeff).length - Object.keys(z.coeff).length);
        let indexLine = tLineGauss.findIndex(ligne => !ligne.done && Object.keys(ligne.coeff).some(e => e != 'X') );
        if (indexLine === -1){
            bOver = true;
            //je prends la premiere lettre qui a un coeff pour X
            let lineX = tLineGauss.find(ligne => Object.entries(ligne.coeff).some(([key,val]) => { return key == 'X' && val != 0; }));
            oX.x = lineX.x / lineX.coeff['X'];
            oX.y = lineX.y / lineX.coeff['X'];;
            continue;
        }
        
        let linePivot = tLineGauss[indexLine];
        let letterPivot = Object.keys(linePivot.coeff).find(e => e!='X');

    
        console.log('-'.repeat(50));
        console.log('Lettre pivot', letterPivot);
        console.log('Ligne pivot', linePivot);
        console.log('-'.repeat(50));
        
        for (let i = 0; i < tLineGauss.length; i++) {
            if (tLineGauss[i].done){
                continue;
            }
            if(i==indexLine){
                continue;
            }
            if (!tLineGauss[i].coeff[letterPivot] || tLineGauss[i].coeff[letterPivot] == 0) {
                continue;
            }
            //TODO appliquer le pivot sur les autres lignes
            //calcul du coeff à appliquer entre les deux lignes
            let coeffPivot = tLineGauss[i].coeff[letterPivot] / linePivot.coeff[letterPivot];
            console.log('COEFF A APPLIQUER',coeffPivot);
            //appliquer ce coefficient pour chaque lettre de la ligne de pivot
            console.log('BEFORE:', tLineGauss[i]);
            Object.entries(linePivot.coeff).forEach(
                ([key, value]) => {
                    //si coeff pas existant dans ligne cible, il faut le creer d'abord
                    if (!tLineGauss[i].coeff[key]){
                        tLineGauss[i].coeff[key] = 0;
                    }
                    tLineGauss[i].coeff[key] = tLineGauss[i].coeff[key] - coeffPivot * value;
                    if (tLineGauss[i].coeff[key] == 0){
                        delete tLineGauss[i].coeff[key];
                    }
                }
            );
            tLineGauss[i].x = tLineGauss[i].x - linePivot.x * coeffPivot;
            tLineGauss[i].y = tLineGauss[i].y - linePivot.y * coeffPivot;
            console.log('AFTER:', tLineGauss[i], '\n');
        }
        tLineGauss[indexLine].done = true;
    } while (!bOver);

    stdFile = JSON.stringify(tLineGauss, null, 2);
    return JSON.stringify({ "x": oX.x, "y": oX.y });

}
function instr_to_gauss(i_instr){
    let oGauss = {
        "coeff":{},
        "x":0,
        "y":0,
        "done":false,
    }
    let splitted = i_instr.split(' ');
    let letter = splitted[0];
    if (String(i_instr).includes('is at')) {
        let [x, y] = splitted[3].split(',').map(Number)
        oGauss.coeff[letter] = 1;
        oGauss.x = x;
        oGauss.y = y;
    } else if (String(i_instr).includes('is between')) {
        let btw1 = splitted[3];
        let btw2 = splitted[5];
        oGauss.coeff[letter] = 2;
        oGauss.coeff[btw1] = -1;
        oGauss.coeff[btw2] = -1;

    } else if (String(i_instr).includes(' from ')) {
        let lFromLetter = splitted[4];
        let [fromX, fromY] = splitted[2].split(',').map(e => parseInt(e));
        oGauss.coeff[letter] = 1;
        oGauss.coeff[lFromLetter] = -1;
        oGauss.x = fromX;
        oGauss.y = fromY;
    }
    return oGauss;
}
// function part_two(t) {
//     let result = 0;

//     //on parcours toutes les instructions pour les mapper par points
//     // const oInstructions = {};
//     const oPoints = {};
//     for (let instr of t) {
//         let splitted = instr.split(' ');
//         let letter = splitted[0];
//         add_instr_bis(oPoints,letter,instr);
//         //enregistrer les instructions pour les points cible, au cas ou il faille les transposer
//         if (String(instr).includes('is between')) {
//             let btw1 = splitted[3];
//             let btw2 = splitted[5];

//             add_instr_bis(oPoints, btw1, transpose_instruction(btw1,instr));
//             add_instr_bis(oPoints, btw2, transpose_instruction(btw2,instr));
//         } else if (String(instr).includes(' from ')) {
//             //FG is +0,-0 from C
//             let fromLetter = splitted[4];
//             // console.log('Transpo:',fromLetter, instr,"=>", transpose_instruction(fromLetter, instr));
//             add_instr_bis(oPoints, fromLetter, transpose_instruction(fromLetter,instr));
//         }
//     }

//     //faire le tableau de coefficient
    
//     // solve('X',oPoints,[]);
//     // oPoints['X'].x.a = 1;
//     // oPoints['X'].x.b = 0;
//     oPoints['X'].coeff.push(get_coeff(1,0,1,0));
//     solve_bis('X',oPoints,1);
    
//     stdFile = JSON.stringify(oPoints, null, 2);

//     //on parcours toutes les transpositions possible, et on ajoute/crée les instructions

//     return JSON.stringify({ "x": oPoints['X'].x, "y": oPoints['X'].y });
// }


function solve_bis(i_solve_letter,io_points,depth){
    if (depth >= 2){
        return;
    }

    // if(i>=40000){
    //     return;
    // }
    // i++;
    // let depth = fromLetters.length;
    // let hierarchy = tHier.join('.')
    // let pathFrom = fromLetters.reverse().join('/');
    // //lettre sans instruction
    // if (!oPoints[letter]) {
    //     console.log('\t❌ SKIPPED BECAUSE', letter, 'DOESNT EXIST')
    //     return;
    // }

    console.log("🎯 Try to solve", i_solve_letter);

    // if (oPoints[letter].solved) {
    //     console.log('\t❌ SKIPPED BECAUSE ALREADY SOLVED')
    //     return;
    // }
    // if (oPoints[letter].tPaths.includes(pathFrom)) {
    //     console.log('\t❌ SKIPPED BECAUSE PATH ALREADY TESTED')
    //     //on a déjà testé ce chemin, donc on passe ?
    //     return;
    // }
    // if (oPoints[letter].alreadyTried) {
    //     console.log('\t❌ SKIPPED BECAUSE', letter, 'ALREADY TRIED');
    //     //on a déjà testé ce chemin, donc on passe ?
    //     return;

    // }
    // oPoints[letter].tPaths.push(pathFrom);
    // oPoints[letter].alreadyTried = true;

    // //Point pas solved, on résoud l'instruction
    // let h = 0;
    // let bSkiped = false;
    for (let instr of io_points[i_solve_letter].tInstructions) {
        // if (bSkiped) {
        //     // h--;
        //     bSkiped = false;
        // }
        // h++;
        console.log('\tW/ instr', instr)
        
        let splitted = instr.split(' ');
        if (String(instr).includes('is at')) {
            let [x, y] = splitted[3].split(',').map(Number)

            io_points[i_solve_letter].coeff.push(get_coeff(0, x, 0, y));
            // io_points[letter].x.a = 0;
            // io_points[letter].x.b = x;

            // io_points[letter].y.a = 0;
            // io_points[letter].y.b = y;
        } else if (String(instr).includes('is between')) {
            let btw1 = splitted[3];
            let btw2 = splitted[5];

        //     //si on vient de la lettre demandé, ca fera une récursivité infinie (dans le cas d'une transposition)
        //     //RG is +1,+1 from X
        //     //RG non encore résolu, mais je cherche X
        //     //==> X is -1,-1 from RG .. pas possible car RG en cours de résolution
        //     //ca sous entend que X aura une autre instruction solvable
        //     if (fromLetters.includes(btw1) || fromLetters.includes(btw2)) {
        //         console.log('\t❌ SKIPPED BECAUSE DEPENDANCY IN FROM PATH');
        //         bSkiped = true;
        //         continue;
        //     }

        //     if (!oPoints[btw1].solved) {
        //         solve(btw1, oPoints, [...fromLetters, letter], [...tHier, h]);
        //     }
        //     if (!oPoints[btw2].solved) {
        //         solve(btw2, oPoints, [...fromLetters, letter], [...tHier, h]);
        //     }

        //     if (!oPoints[btw1].solved || !oPoints[btw2].solved) {
        //         console.log('\t❌ SKIPPED BECAUSE', btw1, 'solved:', oPoints[btw1].solved, 'or', btw2, oPoints[btw2].solved);
        //         bSkiped = true;
        //         continue;
        //     }

        //     oPoints[letter].x = (oPoints[btw1].x + oPoints[btw2].x) / 2
        //     oPoints[letter].y = (oPoints[btw1].y + oPoints[btw2].y) / 2;
        } else if (String(instr).includes(' from ')) {

            let lFromLetter = splitted[4];
            let [fromX, fromY] = splitted[2].split(',').map( e => parseInt(e));
            io_points[i_solve_letter].coeff.forEach(element => {
                io_points[lFromLetter].coeff.push(get_coeff(element.x.a, element.x.b + fromX, element.y.a, element.y.b + fromY));
            });
            

        //     if (fromLetters.includes(lFromLetter)) {
        //         console.log('\t❌ SKIPPED BECAUSE DEPENDANCY IN FROM PATH');
        //         bSkiped = true;
        //         continue;
        //     }

        //     solve(lFromLetter, oPoints, [...fromLetters, letter], [...tHier, h]);

        //     if (!oPoints[lFromLetter].solved) {
        //         console.log('\t❌ SKIPPED BECAUSE', lFromLetter, 'solved:', oPoints[lFromLetter].solved);
        //         bSkiped = true;
        //         continue;
        //     }

        //     let [fromX, fromY] = splitted[2].split(',');
        //     let iFromX = parseInt(fromX.substring(1));
        //     let iFromY = parseInt(fromY.substring(1));
        //     if (fromX[0] == '-') {
        //         iFromX *= -1;
        //     }
        //     if (fromY[0] == '-') {
        //         iFromY *= -1;
        //     }
        //     oPoints[letter].x = oPoints[lFromLetter].x + iFromX;
        //     oPoints[letter].y = oPoints[lFromLetter].y + iFromY;
        } else if (String(instr).includes('add to')) {
        //     //FS is 2*FS add to -1*RB
        //     let [multi1, pt1] = splitted[2].split('*');
        //     let [multi2, pt2] = splitted[5].split('*');


        //     if (fromLetters.includes(pt1) || fromLetters.includes(pt2)) {
        //         console.log('\t❌ SKIPPED BECAUSE DEPENDANCY IN FROM PATH');
        //         bSkiped = true;
        //         continue;
        //     }

        //     solve(pt1, oPoints, [...fromLetters, letter], [...tHier, h]);
        //     solve(pt2, oPoints, [...fromLetters, letter], [...tHier, h]);
        //     if (!oPoints[pt1].solved || !oPoints[pt2].solved) {
        //         console.log('\t❌ SKIPPED BECAUSE', pt1, ' solved: ', oPoints[pt1].solved, 'or', pt2, oPoints[pt2].solved);
        //         bSkiped = true;
        //         continue;
        //     }

        //     // console.log('add to', multi1, pt1, multi2, pt2);
        //     oPoints[letter].x = oPoints[pt1].x * multi1 + oPoints[pt2].x * multi2;
        //     oPoints[letter].y = oPoints[pt1].y * multi1 + oPoints[pt2].y * multi2;
        }
        // console.log(depth, "- ✔️ Solved", letter, "with x:", oPoints[letter].x, ", y:", oPoints[letter].y)
        // oPoints[letter].solved = true;
        // break;
    }
    return;
}

function add_instr(oPoints,letter,instr) {    
    // console.log(letter,'=>',instr)
    if (!oPoints[letter]) {
        oPoints[letter] = {
            "x": -1,
            "y": -1,
            "solved": false,
            "instruction": [],
            "tPaths":[],
            "alreadyTried":false
        }
    }
    oPoints[letter].instruction.push(instr);
}

function get_equation(ax, bx, ay, by) {
    return {
        "x": {
            "a": ax,
            "b": bx
        },
        "y": {
            "a": ay,
            "b": by
        }
    }
}

function add_instr_bis(oPoints, letter, instr) {
    // console.log(letter,'=>',instr)
    if (!oPoints[letter]) {
        oPoints[letter] = {
            "coord": null,
            "tEquations":[],
            // "x": {
            //     "a":null,
            //     "b":null
            // },
            // "y": {
            //     "a": null,
            //     "b": null
            // },
            "tInstructions": []
        }
    }
    oPoints[letter].tInstructions.push(instr);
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
        'input_test': JSON.stringify({ x: 10185, y: 13797 }),
    }

    for (const [key, val] of Object.entries(testFiles)){
        
        tools.readFileSync(require('path').resolve(__dirname, key))
            .then((data) => {
                console.log('');
                console.log('test du fichier', key, 'attendu =>', val)
                let t = data.split('\r\n');
                let res = 0;
                console.time('P1');
                console.log('Partie 1 :>> ', res = part_one(t)[1]);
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
        // 'input_test': JSON.stringify({ x: 10072, y: 13746 }),
        'input_test_2': JSON.stringify({ x: 2, y: 4 }),
        'input_test_3': JSON.stringify({ x: 4000, y: 3000 }),
    }

    for (const [key, val] of Object.entries(testFiles)) {

        tools.readFileSync(require('path').resolve(__dirname, key))
            .then((data) => {
                console.log('');
                console.log('test du fichier', key, 'attendu =>', val)
                let t = data.split('\r\n');
                let res = 0;
                console.time('P2');
                console.log('Partie 2 :>> ', res = pivot_gauss(t));
                // console.log('Partie 2 :>> ', res = part_two(t));
                console.timeEnd('P2');
                if (res == val) {
                    console.log('Fichier OK !', res, val);
                } else {
                    console.error('!!!!!!!!!!Fichier nOK', res, val);
                }
                if (bFile && stdFile != '' && stdFile != undefined){
                    console.log('File written')
                    tools.writeFileSync("./output.txt",stdFile);
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }
}

main();
