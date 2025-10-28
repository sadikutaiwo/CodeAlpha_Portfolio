const elements = [
            {num: 1, symbol: 'H', weight: '[1.00784, 1.00811]', name: 'Hydrogen', state: 'gas', cat: 'nonmetal', row: 1, col: 1},
            {num: 2, symbol: 'He', weight: '4.002602', name: 'Helium', state: 'gas', cat: 'noble', row: 1, col: 18},
            {num: 3, symbol: 'Li', weight: '[6.938, 6.997]', name: 'Lithium', state: 'solid', cat: 'alkali', row: 2, col: 1},
            {num: 4, symbol: 'Be', weight: '9.0121831', name: 'Beryllium', state: 'solid', cat: 'alkaline', row: 2, col: 2},
            {num: 5, symbol: 'B', weight: '[10.806, 10.821]', name: 'Boron', state: 'solid', cat: 'metalloid', row: 2, col: 13},
            {num: 6, symbol: 'C', weight: '[12.0096, 12.0116]', name: 'Carbon', state: 'solid', cat: 'nonmetal', row: 2, col: 14},
            {num: 7, symbol: 'N', weight: '[14.00643, 14.00728]', name: 'Nitrogen', state: 'gas', cat: 'nonmetal', row: 2, col: 15},
            {num: 8, symbol: 'O', weight: '[15.99903, 15.99977]', name: 'Oxygen', state: 'gas', cat: 'nonmetal', row: 2, col: 16},
            {num: 9, symbol: 'F', weight: '18.998', name: 'Fluorine', state: 'gas', cat: 'halogen', row: 2, col: 17},
            {num: 10, symbol: 'Ne', weight: '20.1797', name: 'Neon', state: 'gas', cat: 'noble', row: 2, col: 18},
            {num: 11, symbol: 'Na', weight: '22.98976928', name: 'Sodium', state: 'solid', cat: 'alkali', row: 3, col: 1},
            {num: 12, symbol: 'Mg', weight: '[24.304, 24.307]', name: 'Magnesium', state: 'solid', cat: 'alkaline', row: 3, col: 2},
            {num: 13, symbol: 'Al', weight: '26.9815384', name: 'Aluminium', state: 'solid', cat: 'post-transition', row: 3, col: 13},
            {num: 14, symbol: 'Si', weight: '[28.084, 28.086]', name: 'Silicon', state: 'solid', cat: 'metalloid', row: 3, col: 14},
            {num: 15, symbol: 'P', weight: '30.973762', name: 'Phosphorus', state: 'solid', cat: 'nonmetal', row: 3, col: 15},
            {num: 16, symbol: 'S', weight: '[32.059, 32.076]', name: 'Sulphur', state: 'solid', cat: 'nonmetal', row: 3, col: 16},
            {num: 17, symbol: 'Cl', weight: '[35.446, 35.457]', name: 'Chlorine', state: 'gas', cat: 'halogen', row: 3, col: 17},
            {num: 18, symbol: 'Ar', weight: '[39.792, 39.963]', name: 'Argon', state: 'gas', cat: 'noble', row: 3, col: 18},
            {num: 19, symbol: 'K', weight: '39.0983', name: 'Potassium', state: 'solid', cat: 'alkali', row: 4, col: 1},
            {num: 20, symbol: 'Ca', weight: '40.078', name: 'Calcium', state: 'solid', cat: 'alkaline', row: 4, col: 2},
            {num: 21, symbol: 'Sc', weight: '44.955908', name: 'Scandium', state: 'solid', cat: 'transition', row: 4, col: 3},
            {num: 22, symbol: 'Ti', weight: '47.867', name: 'Titanium', state: 'solid', cat: 'transition', row: 4, col: 4},
            {num: 23, symbol: 'V', weight: '50.9415', name: 'Vanadium', state: 'solid', cat: 'transition', row: 4, col: 5},
            {num: 24, symbol: 'Cr', weight: '51.9961', name: 'Chromium', state: 'solid', cat: 'transition', row: 4, col: 6},
            {num: 25, symbol: 'Mn', weight: '54.938043', name: 'Manganese', state: 'solid', cat: 'transition', row: 4, col: 7},
            {num: 26, symbol: 'Fe', weight: '55.845', name: 'Iron', state: 'solid', cat: 'transition', row: 4, col: 8},
            {num: 27, symbol: 'Co', weight: '58.933194', name: 'Cobalt', state: 'solid', cat: 'transition', row: 4, col: 9},
            {num: 28, symbol: 'Ni', weight: '58.6934', name: 'Nickel', state: 'solid', cat: 'transition', row: 4, col: 10},
            {num: 29, symbol: 'Cu', weight: '63.546', name: 'Copper', state: 'solid', cat: 'transition', row: 4, col: 11},
            {num: 30, symbol: 'Zn', weight: '65.38', name: 'Zinc', state: 'solid', cat: 'transition', row: 4, col: 12},
            {num: 31, symbol: 'Ga', weight: '69.723', name: 'Gallium', state: 'solid', cat: 'post-transition', row: 4, col: 13},
            {num: 32, symbol: 'Ge', weight: '72.63', name: 'Germanium', state: 'solid', cat: 'metalloid', row: 4, col: 14},
            {num: 33, symbol: 'As', weight: '74.921595', name: 'Arsenic', state: 'solid', cat: 'metalloid', row: 4, col: 15},
            {num: 34, symbol: 'Se', weight: '78.971', name: 'Selenium', state: 'solid', cat: 'nonmetal', row: 4, col: 16},
            {num: 35, symbol: 'Br', weight: '[79.901, 79.907]', name: 'Bromine', state: 'liquid', cat: 'halogen', row: 4, col: 17},
            {num: 36, symbol: 'Kr', weight: '83.798', name: 'Krypton', state: 'gas', cat: 'noble', row: 4, col: 18},
            {num: 37, symbol: 'Rb', weight: '85.4678', name: 'Rubidium', state: 'solid', cat: 'alkali', row: 5, col: 1},
            {num: 38, symbol: 'Sr', weight: '87.62', name: 'Strontium', state: 'solid', cat: 'alkaline', row: 5, col: 2},
            {num: 39, symbol: 'Y', weight: '88.90584', name: 'Yttrium', state: 'solid', cat: 'transition', row: 5, col: 3},
            {num: 40, symbol: 'Zr', weight: '91.224', name: 'Zirconium', state: 'solid', cat: 'transition', row: 5, col: 4},
            {num: 41, symbol: 'Nb', weight: '92.90637', name: 'Niobium', state: 'solid', cat: 'transition', row: 5, col: 5},
            {num: 42, symbol: 'Mo', weight: '95.95', name: 'Molybdenum', state: 'solid', cat: 'transition', row: 5, col: 6},
            {num: 43, symbol: 'Tc', weight: '(98)', name: 'Technetium', state: 'synthetic', cat: 'transition', row: 5, col: 7},
            {num: 44, symbol: 'Ru', weight: '101.07', name: 'Ruthenium', state: 'solid', cat: 'transition', row: 5, col: 8},
            {num: 45, symbol: 'Rh', weight: '102.90549', name: 'Rhodium', state: 'solid', cat: 'transition', row: 5, col: 9},
            {num: 46, symbol: 'Pd', weight: '106.42', name: 'Palladium', state: 'solid', cat: 'transition', row: 5, col: 10},
            {num: 47, symbol: 'Ag', weight: '107.8682', name: 'Silver', state: 'solid', cat: 'transition', row: 5, col: 11},
            {num: 48, symbol: 'Cd', weight: '112.414', name: 'Cadmium', state: 'solid', cat: 'transition', row: 5, col: 12},
            {num: 49, symbol: 'In', weight: '114.818', name: 'Indium', state: 'solid', cat: 'post-transition', row: 5, col: 13},
            {num: 50, symbol: 'Sn', weight: '118.71', name: 'Tin', state: 'solid', cat: 'post-transition', row: 5, col: 14},
            {num: 51, symbol: 'Sb', weight: '121.76', name: 'Antimony', state: 'solid', cat: 'metalloid', row: 5, col: 15},
            {num: 52, symbol: 'Te', weight: '127.6', name: 'Tellurium', state: 'solid', cat: 'metalloid', row: 5, col: 16},
            {num: 53, symbol: 'I', weight: '126.90447', name: 'Iodine', state: 'solid', cat: 'halogen', row: 5, col: 17},
            {num: 54, symbol: 'Xe', weight: '131.293', name: 'Xenon', state: 'gas', cat: 'noble', row: 5, col: 18},
            {num: 55, symbol: 'Cs', weight: '132.90545196', name: 'Cesium', state: 'solid', cat: 'alkali', row: 6, col: 1},
            {num: 56, symbol: 'Ba', weight: '137.327', name: 'Barium', state: 'solid', cat: 'alkaline', row: 6, col: 2},
            {num: 57, symbol: 'La', weight: '138.90547', name: 'Lanthanum', state: 'solid', cat: 'lanthanide', row: 6, col: 3, special: 'lanthanide'},
            {num: 72, symbol: 'Hf', weight: '178.486', name: 'Hafnium', state: 'solid', cat: 'transition', row: 6, col: 4},
            {num: 73, symbol: 'Ta', weight: '180.94788', name: 'Tantalum', state: 'solid', cat: 'transition', row: 6, col: 5},
            {num: 74, symbol: 'W', weight: '183.84', name: 'Tungsten', state: 'solid', cat: 'transition', row: 6, col: 6},
            {num: 75, symbol: 'Re', weight: '186.207', name: 'Rhenium', state: 'solid', cat: 'transition', row: 6, col: 7},
            {num: 76, symbol: 'Os', weight: '190.23', name: 'Osmium', state: 'solid', cat: 'transition', row: 6, col: 8},
            {num: 77, symbol: 'Ir', weight: '192.217', name: 'Iridium', state: 'solid', cat: 'transition', row: 6, col: 9},
            {num: 78, symbol: 'Pt', weight: '195.084', name: 'Platinum', state: 'solid', cat: 'transition', row: 6, col: 10},
            {num: 79, symbol: 'Au', weight: '196.96657', name: 'Gold', state: 'solid', cat: 'transition', row: 6, col: 11},
            {num: 80, symbol: 'Hg', weight: '200.592', name: 'Mercury', state: 'liquid', cat: 'transition', row: 6, col: 12},
            {num: 81, symbol: 'Tl', weight: '[204.382, 204.385]', name: 'Thallium', state: 'solid', cat: 'post-transition', row: 6, col: 13},
            {num: 82, symbol: 'Pb', weight: '207.2', name: 'Lead', state: 'solid', cat: 'post-transition', row: 6, col: 14},
            {num: 83, symbol: 'Bi', weight: '208.9804', name: 'Bismuth', state: 'solid', cat: 'post-transition', row: 6, col: 15},
            {num: 84, symbol: 'Po', weight: '(209)', name: 'Polonium', state: 'solid', cat: 'metalloid', row: 6, col: 16},
            {num: 85, symbol: 'At', weight: '(210)', name: 'Astatine', state: 'solid', cat: 'halogen', row: 6, col: 17},
            {num: 86, symbol: 'Rn', weight: '(222)', name: 'Radon', state: 'gas', cat: 'noble', row: 6, col: 18},
            {num: 87, symbol: 'Fr', weight: '(223)', name: 'Francium', state: 'solid', cat: 'alkali', row: 7, col: 1},
            {num: 88, symbol: 'Ra', weight: '(226)', name: 'Radium', state: 'solid', cat: 'alkaline', row: 7, col: 2},
            {num: 89, symbol: 'Ac', weight: '(227)', name: 'Actinium', state: 'solid', cat: 'actinide', row: 7, col: 3, special: 'actinide'},
            {num: 104, symbol: 'Rf', weight: '(261)', name: 'Rutherfordium', state: 'synthetic', cat: 'transition', row: 7, col: 4},
            {num: 105, symbol: 'Db', weight: '(262)', name: 'Dubnium', state: 'synthetic', cat: 'transition', row: 7, col: 5},
            {num: 106, symbol: 'Sg', weight: '(266)', name: 'Seaborgium', state: 'synthetic', cat: 'transition', row: 7, col: 6},
            {num: 107, symbol: 'Bh', weight: '(264)', name: 'Bohrium', state: 'synthetic', cat: 'transition', row: 7, col: 7},
            {num: 108, symbol: 'Hs', weight: '(277)', name: 'Hassium', state: 'synthetic', cat: 'transition', row: 7, col: 8},
            {num: 109, symbol: 'Mt', weight: '(268)', name: 'Meitnerium', state: 'synthetic', cat: 'transition', row: 7, col: 9},
            {num: 110, symbol: 'Ds', weight: '(281)', name: 'Darmstadtium', state: 'synthetic', cat: 'transition', row: 7, col: 10},
            {num: 111, symbol: 'Rg', weight: '(280)', name: 'Roentgenium', state: 'synthetic', cat: 'transition', row: 7, col: 11},
            {num: 112, symbol: 'Cn', weight: '(285)', name: 'Copernicium', state: 'synthetic', cat: 'transition', row: 7, col: 12},
            {num: 113, symbol: 'Nh', weight: '(286)', name: 'Nihonium', state: 'synthetic', cat: 'post-transition', row: 7, col: 13},
            {num: 114, symbol: 'Fl', weight: '(289)', name: 'Flerovium', state: 'synthetic', cat: 'post-transition', row: 7, col: 14},
            {num: 115, symbol: 'Mc', weight: '(288)', name: 'Moscovium', state: 'synthetic', cat: 'post-transition', row: 7, col: 15},
            {num: 116, symbol: 'Lv', weight: '(293)', name: 'Livermorium', state: 'synthetic', cat: 'post-transition', row: 7, col: 16},
            {num: 117, symbol: 'Ts', weight: '(294)', name: 'Tennessine', state: 'synthetic', cat: 'halogen', row: 7, col: 17},
            {num: 118, symbol: 'Og', weight: '(294)', name: 'Oganesson', state: 'synthetic', cat: 'noble', row: 7, col: 18}
        ];

        const lanthanides = [
            {num: 58, symbol: 'Ce', weight: '140.116', name: 'Cerium', state: 'solid'},
            {num: 59, symbol: 'Pr', weight: '140.90766', name: 'Praseodymium', state: 'solid'},
            {num: 60, symbol: 'Nd', weight: '144.242', name: 'Neodymium', state: 'solid'},
            {num: 61, symbol: 'Pm', weight: '(145)', name: 'Promethium', state: 'synthetic'},
            {num: 62, symbol: 'Sm', weight: '150.36', name: 'Samarium', state: 'solid'},
            {num: 63, symbol: 'Eu', weight: '151.964', name: 'Europium', state: 'solid'},
            {num: 64, symbol: 'Gd', weight: '157.25', name: 'Gadolinium', state: 'solid'},
            {num: 65, symbol: 'Tb', weight: '158.925354', name: 'Terbium', state: 'solid'},
            {num: 66, symbol: 'Dy', weight: '162.50', name: 'Dysprosium', state: 'solid'},
            {num: 67, symbol: 'Ho', weight: '164.930328', name: 'Holmium', state: 'solid'},
            {num: 68, symbol: 'Er', weight: '167.259', name: 'Erbium', state: 'solid'},
            {num: 69, symbol: 'Tm', weight: '168.934218', name: 'Thulium', state: 'solid'},
            {num: 70, symbol: 'Yb', weight: '173.045', name: 'Ytterbium', state: 'solid'},
            {num: 71, symbol: 'Lu', weight: '174.9668', name: 'Lutetium', state: 'solid'}
        ];

        const actinides = [
            {num: 90, symbol: 'Th', weight: '232.0377', name: 'Thorium', state: 'solid'},
            {num: 91, symbol: 'Pa', weight: '231.03588', name: 'Protactinium', state: 'solid'},
            {num: 92, symbol: 'U', weight: '238.02891', name: 'Uranium', state: 'solid'},
            {num: 93, symbol: 'Np', weight: '(237)', name: 'Neptunium', state: 'synthetic'},
            {num: 94, symbol: 'Pu', weight: '(244)', name: 'Plutonium', state: 'synthetic'},
            {num: 95, symbol: 'Am', weight: '(243)', name: 'Americium', state: 'synthetic'},
            {num: 96, symbol: 'Cm', weight: '(247)', name: 'Curium', state: 'synthetic'},
            {num: 97, symbol: 'Bk', weight: '(247)', name: 'Berkelium', state: 'synthetic'},
            {num: 98, symbol: 'Cf', weight: '(251)', name: 'Californium', state: 'synthetic'},
            {num: 99, symbol: 'Es', weight: '(252)', name: 'Einsteinium', state: 'synthetic'},
            {num: 100, symbol: 'Fm', weight: '(257)', name: 'Fermium', state: 'synthetic'},
            {num: 101, symbol: 'Md', weight: '(258)', name: 'Mendelevium', state: 'synthetic'},
            {num: 102, symbol: 'No', weight: '(259)', name: 'Nobelium', state: 'synthetic'},
            {num: 103, symbol: 'Lr', weight: '(262)', name: 'Lawrencium', state: 'synthetic'}
        ];

        function createElement(el) {
            return `
                <div class="element">
                    <div class="element-inner">
                        <div class="element-front ${el.cat}">
                            <div class="atomic-number">${el.num}</div>
                            <div class="symbol">${el.symbol}</div>
                            <div class="atomic-weight">${el.weight}</div>
                        </div>
                        <div class="element-back ${el.cat}">
                            <div class="element-name">${el.name}</div>
                            <div class="state">${el.state}</div>
                        </div>
                    </div>
                </div>
            `;
        }

        // Build main table
        const table = document.getElementById('periodicTable');
        const grid = Array(7).fill(null).map(() => Array(18).fill(null));

        elements.forEach(el => {
            grid[el.row - 1][el.col - 1] = el;
        });

        grid.forEach((row, rowIndex) => {
            row.forEach((el, colIndex) => {
                if (el) {
                    table.innerHTML += createElement(el);
                } else {
                    table.innerHTML += '<div class="element empty"></div>';
                }
            });
        });

        // Build lanthanide series
        const lanthanidesGrid = document.getElementById('lanthanides');
        lanthanides.forEach(el => {
            lanthanidesGrid.innerHTML += createElement({...el, cat: 'lanthanide'});
        });

        // Build actinide series
        const actinidesGrid = document.getElementById('actinides');
        actinides.forEach(el => {
            actinidesGrid.innerHTML += createElement({...el, cat: 'actinide'});
        });