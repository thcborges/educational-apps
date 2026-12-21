// ==========================================
// BANCO PEDAGÓGICO DE PALAVRAS — LABORATÓRIO DE SÍLABAS DO RAFAEL
// Conteúdo 100% compatível com GitHub Pages (sem módulos ES / sem nomes pessoais de familiares)
// Fontes: 'dicionario' (Dicionário Rafael), 'laboratorio' (já no app), 'nova' (palavras novas semelhantes)
// ==========================================

window.RAFAEL_WORDS = [
    // ==========================================
    // CATEGORIA: 'h' — O "H" INTROMETIDO (LH, NH, CH)
    // ==========================================
    { word: 'COELHO', syllables: ['CO', 'E', 'LHO'], missingIndex: 2, options: ['LHO', 'LO', 'NHO', 'RO'], emoji: '🐰', category: 'h', source: 'dicionario', hint: 'LÍNGUA NO CÉU DA BOCA (L + H)', clue: 'COME CENOURA E TERMINA COM "LHO"!', readingGroup: 'lh' },
    { word: 'MILHO', syllables: ['MI', 'LHO'], missingIndex: 1, options: ['LHO', 'LO', 'NHO', 'CHO'], emoji: '🌽', category: 'h', source: 'dicionario', hint: 'LÍNGUA NO CÉU DA BOCA (L + H)', clue: 'AMARELINHO E FAZ PIPOCA!', readingGroup: 'lh' },
    { word: 'TELHA', syllables: ['TE', 'LHA'], missingIndex: 1, options: ['LHA', 'LA', 'NHA', 'CHA'], emoji: '🏠', category: 'h', source: 'dicionario', hint: 'L + H FORMA "LHA"', clue: 'FICA NO TELHADO DA CASA!', readingGroup: 'lh' },
    { word: 'TOALHA', syllables: ['TO', 'A', 'LHA'], missingIndex: 2, options: ['LHA', 'LA', 'NHA', 'RA'], emoji: '🧺', category: 'h', source: 'dicionario', hint: 'L + H NO FINAL', clue: 'USAMOS DEPOIS DO BANHO!', readingGroup: 'lh' },
    { word: 'ORELHA', syllables: ['O', 'RE', 'LHA'], missingIndex: 2, options: ['LHA', 'LA', 'NHA', 'LHO'], emoji: '👂', category: 'h', source: 'dicionario', hint: 'TEM "LHA" NO FINAL', clue: 'USAMOS PARA OUVIR OS SONS!', readingGroup: 'lh' },
    { word: 'MINHOCA', syllables: ['MI', 'NHO', 'CA'], missingIndex: 1, options: ['NHO', 'NO', 'LHO', 'MO'], emoji: '🪱', category: 'h', source: 'dicionario', hint: 'SOM QUE SOBE PELO NARIZ (N + H)', clue: 'VIVE NA TERRA E TEM "NHO" NO MEIO!', readingGroup: 'nh' },
    { word: 'ARANHA', syllables: ['A', 'RA', 'NHA'], missingIndex: 2, options: ['NHA', 'NA', 'LHA', 'CHA'], emoji: '🕷️', category: 'h', source: 'dicionario', hint: 'O "H" FAZ CÓCEGAS NO "N"!', clue: 'FAZ TEIA E TERMINA COM "NHA"!', readingGroup: 'nh' },
    { word: 'NINHO', syllables: ['NI', 'NHO'], missingIndex: 1, options: ['NHO', 'NO', 'LHO', 'NHU'], emoji: '🪺', category: 'h', source: 'dicionario', hint: 'N + H NO FINAL', clue: 'CASA DO PASSARINHO NA ÁRVORE!', readingGroup: 'nh' },
    { word: 'CHAVE', syllables: ['CHA', 'VE'], missingIndex: 0, options: ['CHA', 'CA', 'SA', 'JA'], emoji: '🔑', category: 'h', source: 'laboratorio', hint: 'C + H FAZ SOM DE XHHH!', clue: 'ABRE O CADEADO E A PORTA!', readingGroup: 'ch' },
    { word: 'BICHO', syllables: ['BI', 'CHO'], missingIndex: 1, options: ['CHO', 'CO', 'XO', 'LHO'], emoji: '🐾', category: 'h', source: 'laboratorio', hint: 'C + H FAZ SOM DE X', clue: 'OUTRO NOME PARA ANIMAL!', readingGroup: 'ch' },
    { word: 'ABELHA', syllables: ['A', 'BE', 'LHA'], missingIndex: 2, options: ['LHA', 'LA', 'NHA', 'CHA'], emoji: '🐝', category: 'h', source: 'nova', hint: 'L + H NO FINAL', clue: 'VOA NAS FLORES E FAZ MEL!', readingGroup: 'lh' },
    { word: 'OVELHA', syllables: ['O', 'VE', 'LHA'], missingIndex: 2, options: ['LHA', 'LA', 'LHO', 'NHA'], emoji: '🐑', category: 'h', source: 'nova', hint: 'L + H NO FINAL', clue: 'TEM LÃ BEM MACIA!', readingGroup: 'lh' },
    { word: 'FOLHA', syllables: ['FO', 'LHA'], missingIndex: 1, options: ['LHA', 'LA', 'NHA', 'FA'], emoji: '🍃', category: 'h', source: 'nova', hint: 'L + H NO FINAL', clue: 'VERDINHA E CAI DA ÁRVORE!', readingGroup: 'lh' },
    { word: 'PALHAÇO', syllables: ['PA', 'LHA', 'ÇO'], missingIndex: 1, options: ['LHA', 'LA', 'NHA', 'CHA'], emoji: '🤡', category: 'h', source: 'nova', hint: 'L + H NO MEIO', clue: 'FAZ PALHAÇADA NO CIRCO!', readingGroup: 'lh' },
    { word: 'GALINHA', syllables: ['GA', 'LI', 'NHA'], missingIndex: 2, options: ['NHA', 'NA', 'LHA', 'NHO'], emoji: '🐔', category: 'h', source: 'nova', hint: 'N + H NO FINAL', clue: 'BOTA OVO NO GALINHEIRO!', readingGroup: 'nh' },
    { word: 'JOANINHA', syllables: ['JO', 'A', 'NI', 'NHA'], missingIndex: 3, options: ['NHA', 'NA', 'LHA', 'NI'], emoji: '🐞', category: 'h', source: 'nova', hint: 'N + H NO FINAL', clue: 'VERMELHINHA COM PINTAS PRETAS!', readingGroup: 'nh' },
    { word: 'GOLFINHO', syllables: ['GOL', 'FI', 'NHO'], missingIndex: 2, options: ['NHO', 'NO', 'LHO', 'NHA'], emoji: '🐬', category: 'h', source: 'nova', hint: 'N + H NO FINAL', clue: 'PULA ALEGRE NO MAR!', readingGroup: 'nh' },
    { word: 'CAMINHÃO', syllables: ['CA', 'MI', 'NHÃO'], missingIndex: 2, options: ['NHÃO', 'NÃO', 'LHÃO', 'MÃO'], emoji: '🚛', category: 'h', source: 'nova', hint: 'N + H JUNTO DO "ÃO"', clue: 'LEVA CARGAS PESADAS NA ESTRADA!', readingGroup: 'nh' },
    { word: 'CHUVA', syllables: ['CHU', 'VA'], missingIndex: 0, options: ['CHU', 'CU', 'JU', 'SU'], emoji: '🌧️', category: 'h', source: 'nova', hint: 'C + H COM "U"', clue: 'ÁGUA QUE CAI DAS NUVENS!', readingGroup: 'ch' },
    { word: 'CHOCOLATE', syllables: ['CHO', 'CO', 'LA', 'TE'], missingIndex: 0, options: ['CHO', 'CO', 'SO', 'JO'], emoji: '🍫', category: 'h', source: 'nova', hint: 'C + H COM "O"', clue: 'DOCE GOSTOSO FEITO DE CACAU!', readingGroup: 'ch' },
    { word: 'MOCHILA', syllables: ['MO', 'CHI', 'LA'], missingIndex: 1, options: ['CHI', 'CI', 'SI', 'LI'], emoji: '🎒', category: 'h', source: 'nova', hint: 'C + H COM "I" NO MEIO', clue: 'LEVAMOS NAS COSTAS!', readingGroup: 'ch' },
    { word: 'CHAPÉU', syllables: ['CHA', 'PÉU'], missingIndex: 0, options: ['CHA', 'CA', 'XA', 'SHA'], emoji: '🎩', category: 'h', source: 'nova', hint: 'C + H NO COMEÇO', clue: 'USAMOS NA CABEÇA!', readingGroup: 'ch' },

    // ==========================================
    // CATEGORIA: 'vogal' — VOGAL NA FRENTE (AR/AS/AN-AM/AL)
    // ==========================================
    { word: 'GARFO', syllables: ['GAR', 'FO'], missingIndex: 0, options: ['GAR', 'GA', 'GRA', 'GAS'], emoji: '🍴', category: 'vogal', source: 'dicionario', hint: 'MOTORZINHO DO "R" NO FINAL', clue: 'USAMOS PARA COMER MACARRÃO!', readingGroup: 'ar' },
    { word: 'PORTA', syllables: ['POR', 'TA'], missingIndex: 0, options: ['POR', 'PO', 'PRO', 'POS'], emoji: '🚪', category: 'vogal', source: 'dicionario', hint: 'ABRE COM "PO" E TREME O "R"', clue: 'ABRE E FECHA NA CASA!', readingGroup: 'ar' },
    { word: 'PORCO', syllables: ['POR', 'CO'], missingIndex: 0, options: ['POR', 'PO', 'PRO', 'POL'], emoji: '🐷', category: 'vogal', source: 'dicionario', hint: 'VOGAL + R NO MEIO', clue: 'FAZ OINC OINC NA FAZENDA!', readingGroup: 'ar' },
    { word: 'CIRCO', syllables: ['CIR', 'CO'], missingIndex: 0, options: ['CIR', 'CI', 'CRI', 'CIS'], emoji: '🎪', category: 'vogal', source: 'dicionario', hint: 'VOGAL I + R', clue: 'TEM PALHAÇO E MALABARISTA!', readingGroup: 'ar' },
    { word: 'URSO', syllables: ['UR', 'SO'], missingIndex: 0, options: ['UR', 'RU', 'US', 'UL'], emoji: '🐻', category: 'vogal', source: 'laboratorio', hint: 'COMEÇA COM "U" E O "R"', clue: 'GRANDE, PELUDO E AMA MEL!', readingGroup: 'ar' },
    { word: 'BARCO', syllables: ['BAR', 'CO'], missingIndex: 0, options: ['BAR', 'BA', 'BRA', 'BAS'], emoji: '⛵', category: 'vogal', source: 'laboratorio', hint: 'A + R EM "BAR"', clue: 'NAVEGA NA ÁGUA!', readingGroup: 'ar' },
    { word: 'ÁRVORE', syllables: ['ÁR', 'VO', 'RE'], missingIndex: 0, options: ['ÁR', 'RÁ', 'ÁS', 'ÁL'], emoji: '🌳', category: 'vogal', source: 'laboratorio', hint: 'COMEÇA COM "ÁR"', clue: 'TEM TRONCO, GALHOS E FOLHAS!', readingGroup: 'ar' },
    { word: 'ESCADA', syllables: ['ES', 'CA', 'DA'], missingIndex: 0, options: ['ES', 'SE', 'EC', 'AS'], emoji: '🪜', category: 'vogal', source: 'laboratorio', hint: 'O "E" FALA E O "S" ASSOBIA', clue: 'USAMOS PARA SUBIR BEM ALTO!', readingGroup: 'as' },
    { word: 'ESPADA', syllables: ['ES', 'PA', 'DA'], missingIndex: 0, options: ['ES', 'SE', 'ER', 'IS'], emoji: '⚔️', category: 'vogal', source: 'laboratorio', hint: 'COMEÇA COM "ES"', clue: 'ARMA DO CAVALEIRO!', readingGroup: 'as' },
    { word: 'CASTELO', syllables: ['CAS', 'TE', 'LO'], missingIndex: 0, options: ['CAS', 'CA', 'CAR', 'CAL'], emoji: '🏰', category: 'vogal', source: 'laboratorio', hint: 'ASSOBIO DO "S" DEPOIS DO CA', clue: 'ONDE MORAM O REI E A RAINHA!', readingGroup: 'as' },
    { word: 'FUSCA', syllables: ['FUS', 'CA'], missingIndex: 0, options: ['FUS', 'FU', 'FUR', 'FUL'], emoji: '🚗', category: 'vogal', source: 'dicionario', hint: 'U + S EM "FUS"', clue: 'CARRINHO ANTIGO REDONDINHO!', readingGroup: 'as' },
    { word: 'LÁPIS', syllables: ['LÁ', 'PIS'], missingIndex: 1, options: ['PIS', 'PI', 'PIR', 'PIL'], emoji: '✏️', category: 'vogal', source: 'dicionario', hint: 'TERMINA COM "IS"', clue: 'USAMOS PARA DESENHAR E ESCREVER!', readingGroup: 'as' },
    { word: 'DENTE', syllables: ['DEN', 'TE'], missingIndex: 0, options: ['DEN', 'DE', 'DEM', 'DRE'], emoji: '🦷', category: 'vogal', source: 'dicionario', hint: 'USA "N" ANTES DO "T"', clue: 'ESCOVAMOS TODO DIA!', readingGroup: 'an' },
    { word: 'MORANGO', syllables: ['MO', 'RAN', 'GO'], missingIndex: 1, options: ['RAN', 'RA', 'RAM', 'RÃO'], emoji: '🍓', category: 'vogal', source: 'dicionario', hint: 'USA "N" ANTES DO "G"', clue: 'FRUTA VERMELHA COM PINTINHAS!', readingGroup: 'an' },
    { word: 'DIAMANTE', syllables: ['DI', 'A', 'MAN', 'TE'], missingIndex: 2, options: ['MAN', 'MA', 'MAM', 'MAR'], emoji: '💎', category: 'vogal', source: 'dicionario', hint: 'USA "N" ANTES DO "T"', clue: 'PEDRA PRECIOSA QUE BRILHA!', readingGroup: 'an' },
    { word: 'CINTO', syllables: ['CIN', 'TO'], missingIndex: 0, options: ['CIN', 'CI', 'CIM', 'CIR'], emoji: '🎗️', category: 'vogal', source: 'dicionario', hint: 'USA "N" ANTES DO "T"', clue: 'SEGURA A CALÇA!', readingGroup: 'an' },
    { word: 'TAMPA', syllables: ['TAM', 'PA'], missingIndex: 0, options: ['TAM', 'TAN', 'TA', 'TRA'], emoji: '🍲', category: 'vogal', source: 'laboratorio', hint: 'M ANTES DO IRMÃO "P"!', clue: 'FECHA A PANELA!', readingGroup: 'am' },
    { word: 'BOMBEIRO', syllables: ['BOM', 'BEI', 'RO'], missingIndex: 0, options: ['BOM', 'BON', 'BO', 'BRO'], emoji: '🚒', category: 'vogal', source: 'laboratorio', hint: 'M ANTES DO IRMÃO "B"!', clue: 'APAGA O FOGO COM A MANGUEIRA!', readingGroup: 'am' },
    { word: 'AMBULÂNCIA', syllables: ['AM', 'BU', 'LÂN', 'CIA'], missingIndex: 0, options: ['AM', 'AN', 'AL', 'AR'], emoji: '🚑', category: 'vogal', source: 'laboratorio', hint: 'M ANTES DO IRMÃO "B"!', clue: 'FAZ UI-UI LEVANDO PRO HOSPITAL!', readingGroup: 'am' },
    { word: 'SOL', syllables: ['SOL'], missingIndex: 0, options: ['SOL', 'SOU', 'SOR', 'SOS'], emoji: '☀️', category: 'vogal', source: 'laboratorio', hint: 'L NO FINAL COM SOM DE U', clue: 'BRILHA QUENTINHO NO CÉU!', readingGroup: 'al' },
    { word: 'AZUL', syllables: ['A', 'ZUL'], missingIndex: 1, options: ['ZUL', 'ZU', 'ZUR', 'ZUS'], emoji: '🔵', category: 'vogal', source: 'dicionario', hint: 'TERMINA COM "L" (SOM DE U)', clue: 'A COR DO CÉU E DO MAR!', readingGroup: 'al' },
    { word: 'VULCÃO', syllables: ['VUL', 'CÃO'], missingIndex: 0, options: ['VUL', 'VU', 'VUR', 'VUS'], emoji: '🌋', category: 'vogal', source: 'dicionario', hint: 'L COM SOM DE U EM "VUL"', clue: 'MONTANHA QUE SOLTA LAVA!', readingGroup: 'al' },
    { word: 'JORNAL', syllables: ['JOR', 'NAL'], missingIndex: 1, options: ['NAL', 'NA', 'NAR', 'NAS'], emoji: '📰', category: 'vogal', source: 'dicionario', hint: 'TERMINA COM "AL"', clue: 'PAPEL COM NOTÍCIAS!', readingGroup: 'al' },
    { word: 'BALDE', syllables: ['BAL', 'DE'], missingIndex: 0, options: ['BAL', 'BA', 'BAR', 'BAS'], emoji: '🪣', category: 'vogal', source: 'laboratorio', hint: 'L COM SOM DE U EM "BAL"', clue: 'LEVA ÁGUA OU AREIA NA PRAIA!', readingGroup: 'al' },
    { word: 'TARTARUGA', syllables: ['TAR', 'TA', 'RU', 'GA'], missingIndex: 0, options: ['TAR', 'TA', 'TRA', 'TAS'], emoji: '🐢', category: 'vogal', source: 'nova', hint: 'A + R NO COMEÇO', clue: 'ANDA DEVAGAR E CARREGA O CASCO!', readingGroup: 'ar' },
    { word: 'MARTELO', syllables: ['MAR', 'TE', 'LO'], missingIndex: 0, options: ['MAR', 'MA', 'MAL', 'MAS'], emoji: '🔨', category: 'vogal', source: 'nova', hint: 'A + R EM "MAR"', clue: 'BATE O PREGO NA MADEIRA!', readingGroup: 'ar' },
    { word: 'FORMIGA', syllables: ['FOR', 'MI', 'GA'], missingIndex: 0, options: ['FOR', 'FO', 'FRO', 'FOS'], emoji: '🐜', category: 'vogal', source: 'nova', hint: 'O + R EM "FOR"', clue: 'PEQUENININHA E MUITO TRABALHADORA!', readingGroup: 'ar' },
    { word: 'SORVETE', syllables: ['SOR', 'VE', 'TE'], missingIndex: 0, options: ['SOR', 'SO', 'SOL', 'SOS'], emoji: '🍦', category: 'vogal', source: 'nova', hint: 'O + R EM "SOR"', clue: 'GELADINHO E DOCE NO CALOR!', readingGroup: 'ar' },
    { word: 'BORBOLETA', syllables: ['BOR', 'BO', 'LE', 'TA'], missingIndex: 0, options: ['BOR', 'BO', 'BRO', 'BOL'], emoji: '🦋', category: 'vogal', source: 'nova', hint: 'O + R EM "BOR"', clue: 'TEM ASAS COLORIDAS E VOA!', readingGroup: 'ar' },
    { word: 'ESCOLA', syllables: ['ES', 'CO', 'LA'], missingIndex: 0, options: ['ES', 'SE', 'EL', 'ER'], emoji: '🏫', category: 'vogal', source: 'nova', hint: 'COMEÇA COM "ES"', clue: 'LUGAR DE APRENDER COM OS AMIGOS!', readingGroup: 'as' },
    { word: 'FESTA', syllables: ['FES', 'TA'], missingIndex: 0, options: ['FES', 'FE', 'FER', 'FEL'], emoji: '🎉', category: 'vogal', source: 'nova', hint: 'E + S EM "FES"', clue: 'TEM BOLO, BEXIGA E ALEGRIA!', readingGroup: 'as' },
    { word: 'ELEFANTE', syllables: ['E', 'LE', 'FAN', 'TE'], missingIndex: 2, options: ['FAN', 'FA', 'FAM', 'FAR'], emoji: '🐘', category: 'vogal', source: 'nova', hint: 'USA "N" ANTES DO "T"', clue: 'GIGANTE E TEM TROMBA COMPRIDA!', readingGroup: 'an' },
    { word: 'PANDA', syllables: ['PAN', 'DA'], missingIndex: 0, options: ['PAN', 'PA', 'PAM', 'PAR'], emoji: '🐼', category: 'vogal', source: 'nova', hint: 'USA "N" ANTES DO "D"', clue: 'URSO PRETO E BRANCO QUE COME BAMBU!', readingGroup: 'an' },
    { word: 'PONTE', syllables: ['PON', 'TE'], missingIndex: 0, options: ['PON', 'PO', 'POM', 'POR'], emoji: '🌉', category: 'vogal', source: 'nova', hint: 'USA "N" ANTES DO "T"', clue: 'ATRAVESSA POR CIMA DO RIO!', readingGroup: 'an' },
    { word: 'TAMBOR', syllables: ['TAM', 'BOR'], missingIndex: 0, options: ['TAM', 'TAN', 'TA', 'TAR'], emoji: '🥁', category: 'vogal', source: 'nova', hint: 'M ANTES DO IRMÃO "B"!', clue: 'INSTRUMENTO QUE FAZ TUM-TUM!', readingGroup: 'am' },
    { word: 'LÂMPADA', syllables: ['LÂM', 'PA', 'DA'], missingIndex: 0, options: ['LÂM', 'LÂN', 'LÁ', 'LÁR'], emoji: '💡', category: 'vogal', source: 'nova', hint: 'M ANTES DO IRMÃO "P"!', clue: 'ACENDE E ILUMINA O QUARTO!', readingGroup: 'am' },
    { word: 'CARACOL', syllables: ['CA', 'RA', 'COL'], missingIndex: 2, options: ['COL', 'CO', 'COR', 'COS'], emoji: '🐌', category: 'vogal', source: 'nova', hint: 'TERMINA COM "OL"', clue: 'CARREGA UMA CONCHA ENROLADINHA!', readingGroup: 'al' },
    { word: 'ANEL', syllables: ['A', 'NEL'], missingIndex: 1, options: ['NEL', 'NE', 'NER', 'NES'], emoji: '💍', category: 'vogal', source: 'nova', hint: 'TERMINA COM "EL"', clue: 'BRILHA NO DEDO!', readingGroup: 'al' },

    // ==========================================
    // CATEGORIA: 'amigos' — SUPER-AMIGOS (QU, GU, R/RR, S/SS)
    // ==========================================
    { word: 'QUEIJO', syllables: ['QUEI', 'JO'], missingIndex: 0, options: ['QUEI', 'CEI', 'GEI', 'TEI'], emoji: '🧀', category: 'amigos', source: 'dicionario', hint: 'O "U" NÃO LARGA O "Q"', clue: 'O RATINHO ADORA COMER!', readingGroup: 'qu' },
    { word: 'QUIABO', syllables: ['QUI', 'A', 'BO'], missingIndex: 0, options: ['QUI', 'CI', 'GUI', 'QUE'], emoji: '🥬', category: 'amigos', source: 'dicionario', hint: 'Q + U + I', clue: 'LEGUME VERDINHO!', readingGroup: 'qu' },
    { word: 'CARRO', syllables: ['CA', 'RRO'], missingIndex: 1, options: ['RRO', 'RO', 'RRA', 'LO'], emoji: '🏎️', category: 'amigos', source: 'laboratorio', hint: 'DOIS "RR" FORTES!', clue: 'CORRE RÁPIDO NA PISTA!', readingGroup: 'rr' },
    { word: 'BARRACA', syllables: ['BA', 'RRA', 'CA'], missingIndex: 1, options: ['RRA', 'RA', 'RRE', 'SSA'], emoji: '⛺', category: 'amigos', source: 'dicionario', hint: 'DOIS "RR" NO MEIO', clue: 'USAMOS PARA ACAMPAR!', readingGroup: 'rr' },
    { word: 'BEZERRO', syllables: ['BE', 'ZE', 'RRO'], missingIndex: 2, options: ['RRO', 'RO', 'RRA', 'NO'], emoji: '🐮', category: 'amigos', source: 'dicionario', hint: 'DOIS "RR" FORTES', clue: 'FILHOTINHO DA VACA!', readingGroup: 'rr' },
    { word: 'BURRO', syllables: ['BU', 'RRO'], missingIndex: 1, options: ['RRO', 'RO', 'RU', 'RRE'], emoji: '🫏', category: 'amigos', source: 'dicionario', hint: 'DOIS "RR" NO FINAL', clue: 'PARENTE ORELHUDO DO CAVALO!', readingGroup: 'rr' },
    { word: 'FERRO', syllables: ['FE', 'RRO'], missingIndex: 1, options: ['RRO', 'RO', 'RRE', 'GO'], emoji: '🔩', category: 'amigos', source: 'dicionario', hint: 'DOIS "RR" FORTES', clue: 'METAL BEM DURO E FORTE!', readingGroup: 'rr' },
    { word: 'PÁSSARO', syllables: ['PÁ', 'SSA', 'RO'], missingIndex: 1, options: ['SSA', 'SA', 'ZA', 'RRA'], emoji: '🐦', category: 'amigos', source: 'dicionario', hint: 'DOIS "SS" PARA SOM DE S FORTE', clue: 'TEM PENAS E VOA NO CÉU!', readingGroup: 'ss' },
    { word: 'DINOSSAURO', syllables: ['DI', 'NO', 'SSAU', 'RO'], missingIndex: 2, options: ['SSAU', 'SAU', 'ZAU', 'RRAU'], emoji: '🦖', category: 'amigos', source: 'dicionario', hint: 'DOIS "SS" NO MEIO!', clue: 'LAGARTO GIGANTE DA PRÉ-HISTÓRIA!', readingGroup: 'ss' },
    { word: 'PÊSSEGO', syllables: ['PÊ', 'SSE', 'GO'], missingIndex: 1, options: ['SSE', 'SE', 'ZE', 'RRE'], emoji: '🍑', category: 'amigos', source: 'dicionario', hint: 'DOIS "SS" COM "E"', clue: 'FRUTA DOCINHA E AVELUDADA!', readingGroup: 'ss' },
    { word: 'GIRASSOL', syllables: ['GI', 'RA', 'SSOL'], missingIndex: 2, options: ['SSOL', 'SOL', 'ZOL', 'RROL'], emoji: '🌻', category: 'amigos', source: 'dicionario', hint: 'DOIS "SS" + "OL" NO FINAL', clue: 'FLOR AMARELA QUE OLHA PRO SOL!', readingGroup: 'ss' },
    { word: 'FOGUETE', syllables: ['FO', 'GUE', 'TE'], missingIndex: 1, options: ['GUE', 'GE', 'QUE', 'GU'], emoji: '🚀', category: 'amigos', source: 'nova', hint: 'G + U + E (SOM DE GÊ DURO)', clue: 'VOA ATÉ A LUA E AS ESTRELAS!', readingGroup: 'gu' },
    { word: 'GUITARRA', syllables: ['GUI', 'TA', 'RRA'], missingIndex: 0, options: ['GUI', 'GI', 'QUI', 'GUE'], emoji: '🎸', category: 'amigos', source: 'nova', hint: 'G + U + I', clue: 'INSTRUMENTO DE ROCK!', readingGroup: 'gu' },
    { word: 'ESQUILO', syllables: ['ES', 'QUI', 'LO'], missingIndex: 1, options: ['QUI', 'CI', 'QUE', 'GUI'], emoji: '🐿️', category: 'amigos', source: 'nova', hint: 'Q + U + I NO MEIO', clue: 'RABO PELUDO E AMA NOZES!', readingGroup: 'qu' },
    { word: 'MOSQUITO', syllables: ['MOS', 'QUI', 'TO'], missingIndex: 1, options: ['QUI', 'CI', 'QUE', 'KI'], emoji: '🦟', category: 'amigos', source: 'nova', hint: 'Q + U + I', clue: 'INSETO QUE FAZ BZZZ!', readingGroup: 'qu' },
    { word: 'CACHORRO', syllables: ['CA', 'CHO', 'RRO'], missingIndex: 2, options: ['RRO', 'RO', 'RRA', 'CO'], emoji: '🐶', category: 'amigos', source: 'nova', hint: 'TEM "CHO" E "RRO"!', clue: 'FAZ AU-AU E ABANA O RABO!', readingGroup: 'rr' },
    { word: 'TORRE', syllables: ['TO', 'RRE'], missingIndex: 1, options: ['RRE', 'RE', 'RRA', 'RRI'], emoji: '🗼', category: 'amigos', source: 'nova', hint: 'DOIS "RR" COM "E"', clue: 'PARTE BEM ALTA DO CASTELO!', readingGroup: 'rr' },
    { word: 'VASSOURA', syllables: ['VA', 'SSOU', 'RA'], missingIndex: 1, options: ['SSOU', 'SOU', 'ZOU', 'RROU'], emoji: '🧹', category: 'amigos', source: 'nova', hint: 'DOIS "SS" COM "OU"', clue: 'VARRE A CASA INTEIRA!', readingGroup: 'ss' },
    { word: 'OSSO', syllables: ['O', 'SSO'], missingIndex: 1, options: ['SSO', 'SO', 'ZO', 'RRO'], emoji: '🦴', category: 'amigos', source: 'nova', hint: 'DOIS "SS" COM "O"', clue: 'O CACHORRO ADORA ROER!', readingGroup: 'ss' },
    { word: 'RAPOSA', syllables: ['RA', 'PO', 'SA'], missingIndex: 2, options: ['SA', 'SSA', 'ZA', 'RA'], emoji: '🦊', category: 'amigos', source: 'nova', hint: '1 "S" COM SOM DE "Z"', clue: 'LARANJINHA DE RABO PELUDO!', readingGroup: 'ss' },

    // ==========================================
    // CATEGORIA: 'encontros' — ENCONTROS CONSONANTAIS (BR, CR, DR, FR, GR, PR, TR, VR / BL, CL, FL, GL, PL)
    // ==========================================
    { word: 'TIGRE', syllables: ['TI', 'GRE'], missingIndex: 1, options: ['GRE', 'GE', 'GUE', 'GER'], emoji: '🐯', category: 'encontros', source: 'dicionario', hint: 'O "R" ENTROU ENTRE O "G" E O "E"', clue: 'GATO GIGANTE LISTRADO!', readingGroup: 'encontro-r' },
    { word: 'ZEBRA', syllables: ['ZE', 'BRA'], missingIndex: 1, options: ['BRA', 'BA', 'BAR', 'BLA'], emoji: '🦓', category: 'encontros', source: 'dicionario', hint: 'B + R + A', clue: 'LISTRAS PRETAS E BRANCAS!', readingGroup: 'encontro-r' },
    { word: 'LIVRO', syllables: ['LI', 'VRO'], missingIndex: 1, options: ['VRO', 'VO', 'VOR', 'VLO'], emoji: '📘', category: 'encontros', source: 'dicionario', hint: 'V + R + O', clue: 'CHEIO DE HISTÓRIAS PARA LER!', readingGroup: 'encontro-r' },
    { word: 'XADREZ', syllables: ['XA', 'DREZ'], missingIndex: 1, options: ['DREZ', 'DEZ', 'DER', 'BREZ'], emoji: '♟️', category: 'encontros', source: 'dicionario', hint: 'D + R + E + Z', clue: 'JOGO DO REI E DA RAINHA!', readingGroup: 'encontro-r' },
    { word: 'QUATRO', syllables: ['QUA', 'TRO'], missingIndex: 1, options: ['TRO', 'TO', 'TOR', 'TLO'], emoji: '4️⃣', category: 'encontros', source: 'dicionario', hint: 'T + R + O', clue: 'NÚMERO DEPOIS DO TRÊS!', readingGroup: 'encontro-r' },
    { word: 'QUADRO', syllables: ['QUA', 'DRO'], missingIndex: 1, options: ['DRO', 'DO', 'DOR', 'BRO'], emoji: '🖼️', category: 'encontros', source: 'dicionario', hint: 'D + R + O', clue: 'PINTURA PENDURADA NA PAREDE!', readingGroup: 'encontro-r' },
    { word: 'BICICLETA', syllables: ['BI', 'CI', 'CLE', 'TA'], missingIndex: 2, options: ['CLE', 'CE', 'CRE', 'CEL'], emoji: '🚲', category: 'encontros', source: 'dicionario', hint: 'O "L" ENTROU ENTRE "C" E "E"', clue: 'TEM DUAS RODAS E PEDAL!', readingGroup: 'encontro-l' },
    { word: 'DRAGÃO', syllables: ['DRA', 'GÃO'], missingIndex: 0, options: ['DRA', 'DA', 'DAR', 'BRA'], emoji: '🐉', category: 'encontros', source: 'nova', hint: 'D + R + A', clue: 'MONSTRO DE ASAS QUE SOLTA FOGO!', readingGroup: 'encontro-r' },
    { word: 'TRATOR', syllables: ['TRA', 'TOR'], missingIndex: 0, options: ['TRA', 'TA', 'TAR', 'TLA'], emoji: '🚜', category: 'encontros', source: 'nova', hint: 'T + R + A', clue: 'MÁQUINA FORTE DA FAZENDA!', readingGroup: 'encontro-r' },
    { word: 'TREM', syllables: ['TREM'], missingIndex: 0, options: ['TREM', 'TEM', 'TEN', 'TREN'], emoji: '🚂', category: 'encontros', source: 'nova', hint: 'T + R + E + M', clue: 'ANDA NOS TRILHOS E FAZ PIUÍ!', readingGroup: 'encontro-r' },
    { word: 'BRUXA', syllables: ['BRU', 'XA'], missingIndex: 0, options: ['BRU', 'BU', 'BUR', 'BLU'], emoji: '🧙‍♀️', category: 'encontros', source: 'nova', hint: 'B + R + U', clue: 'VOA NA VASSOURA NAS HISTÓRIAS!', readingGroup: 'encontro-r' },
    { word: 'COBRA', syllables: ['CO', 'BRA'], missingIndex: 1, options: ['BRA', 'BA', 'BAR', 'BLA'], emoji: '🐍', category: 'encontros', source: 'nova', hint: 'B + R + A', clue: 'RASTEJA E FAZ SSSS!', readingGroup: 'encontro-r' },
    { word: 'PEDRA', syllables: ['PE', 'DRA'], missingIndex: 1, options: ['DRA', 'DA', 'DAR', 'TRA'], emoji: '🪨', category: 'encontros', source: 'nova', hint: 'D + R + A', clue: 'BEM DURINHA NO CHÃO!', readingGroup: 'encontro-r' },
    { word: 'GRILO', syllables: ['GRI', 'LO'], missingIndex: 0, options: ['GRI', 'GI', 'GIR', 'GLI'], emoji: '🦗', category: 'encontros', source: 'nova', hint: 'G + R + I', clue: 'PULA E FAZ CRI-CRI À NOITE!', readingGroup: 'encontro-r' },
    { word: 'FRUTA', syllables: ['FRU', 'TA'], missingIndex: 0, options: ['FRU', 'FU', 'FUR', 'FLU'], emoji: '🍎', category: 'encontros', source: 'nova', hint: 'F + R + U', clue: 'MAÇÃ, BANANA E MORANGO SÃO...', readingGroup: 'encontro-r' },
    { word: 'PRATO', syllables: ['PRA', 'TO'], missingIndex: 0, options: ['PRA', 'PA', 'PAR', 'PLA'], emoji: '🍽️', category: 'encontros', source: 'nova', hint: 'P + R + A', clue: 'ONDE COLOCAMOS A COMIDA!', readingGroup: 'encontro-r' },
    { word: 'ESTRELA', syllables: ['ES', 'TRE', 'LA'], missingIndex: 1, options: ['TRE', 'TE', 'TER', 'TLE'], emoji: '⭐', category: 'encontros', source: 'nova', hint: 'T + R + E NO MEIO!', clue: 'BRILHA NO CÉU À NOITE!', readingGroup: 'encontro-r' },
    { word: 'PLANETA', syllables: ['PLA', 'NE', 'TA'], missingIndex: 0, options: ['PLA', 'PA', 'PRA', 'PAL'], emoji: '🪐', category: 'encontros', source: 'nova', hint: 'P + L + A', clue: 'A TERRA E SATURNO SÃO...', readingGroup: 'encontro-l' },
    { word: 'FLORESTA', syllables: ['FLO', 'RES', 'TA'], missingIndex: 0, options: ['FLO', 'FO', 'FRO', 'FOL'], emoji: '🌲', category: 'encontros', source: 'nova', hint: 'F + L + O', clue: 'CHEIA DE ÁRVORES E ANIMAIS!', readingGroup: 'encontro-l' },
    { word: 'BLOCO', syllables: ['BLO', 'CO'], missingIndex: 0, options: ['BLO', 'BO', 'BRO', 'BOL'], emoji: '🧱', category: 'encontros', source: 'nova', hint: 'B + L + O', clue: 'PEÇA DE MONTAR TORRES!', readingGroup: 'encontro-l' },
    { word: 'FLAUTA', syllables: ['FLAU', 'TA'], missingIndex: 0, options: ['FLAU', 'FAU', 'FRAU', 'FLAR'], emoji: '🪈', category: 'encontros', source: 'nova', hint: 'F + L + AU', clue: 'INSTRUMENTO DE SOPRO!', readingGroup: 'encontro-l' },
    { word: 'FLECHA', syllables: ['FLE', 'CHA'], missingIndex: 0, options: ['FLE', 'FE', 'FRE', 'FEL'], emoji: '🏹', category: 'encontros', source: 'nova', hint: 'F + L + E', clue: 'VOA DO ARCO DO ARQUEIRO!', readingGroup: 'encontro-l' },

    // ==========================================
    // CATEGORIA: 'dicionario' — CLÁSSICAS DO DICIONÁRIO RAFAEL
    // ==========================================
    { word: 'BANANA', syllables: ['BA', 'NA', 'NA'], missingIndex: 1, options: ['NA', 'MA', 'NHA', 'LA'], emoji: '🍌', category: 'dicionario', source: 'dicionario', hint: 'SÍLABAS SIMPLES REPETIDAS', clue: 'FRUTA AMARELA DO MACACO!', readingGroup: 'dic' },
    { word: 'CAVALO', syllables: ['CA', 'VA', 'LO'], missingIndex: 1, options: ['VA', 'FA', 'BA', 'LA'], emoji: '🐴', category: 'dicionario', source: 'dicionario', hint: 'V + A NO MEIO', clue: 'GALOPA POCOTÓ-POCOTÓ!', readingGroup: 'dic' },
    { word: 'MACACO', syllables: ['MA', 'CA', 'CO'], missingIndex: 2, options: ['CO', 'GO', 'TO', 'CHO'], emoji: '🐵', category: 'dicionario', source: 'dicionario', hint: 'C + O NO FINAL', clue: 'PULA DE GALHO EM GALHO!', readingGroup: 'dic' },
    { word: 'JACARÉ', syllables: ['JA', 'CA', 'RÉ'], missingIndex: 0, options: ['JA', 'GA', 'CHA', 'XA'], emoji: '🐊', category: 'dicionario', source: 'dicionario', hint: 'COMEÇA COM "JA"', clue: 'BOCÃO VERDE NO RIO!', readingGroup: 'dic' },
    { word: 'TUCANO', syllables: ['TU', 'CA', 'NO'], missingIndex: 0, options: ['TU', 'DU', 'PU', 'BU'], emoji: '🦜', category: 'dicionario', source: 'dicionario', hint: 'T + U NO COMEÇO', clue: 'AVE COM BICO LARANJÃO!', readingGroup: 'dic' },
    { word: 'GIRAFA', syllables: ['GI', 'RA', 'FA'], missingIndex: 0, options: ['GI', 'JI', 'GUI', 'TI'], emoji: '🦒', category: 'dicionario', source: 'dicionario', hint: 'G + I TEM SOM DE "JI"', clue: 'TEM O PESCOÇO BEM COMPRIDO!', readingGroup: 'dic' },
    { word: 'HIPOPÓTAMO', syllables: ['HI', 'PO', 'PÓ', 'TA', 'MO'], missingIndex: 0, options: ['HI', 'PI', 'FI', 'MI'], emoji: '🦛', category: 'dicionario', source: 'dicionario', hint: 'O "H" NO COMEÇO É MUDO!', clue: 'ANIMAL GRANDÃO DO RIO!', readingGroup: 'dic' },
    { word: 'HELICÓPTERO', syllables: ['HE', 'LI', 'CÓP', 'TE', 'RO'], missingIndex: 0, options: ['HE', 'LE', 'PE', 'RE'], emoji: '🚁', category: 'dicionario', source: 'dicionario', hint: 'COMEÇA COM "H" MUDO!', clue: 'VOA COM HÉLICE GIRANDO!', readingGroup: 'dic' },
    { word: 'ROBÔ', syllables: ['RO', 'BÔ'], missingIndex: 1, options: ['BÔ', 'PÔ', 'DÔ', 'VÔ'], emoji: '🤖', category: 'dicionario', source: 'dicionario', hint: 'TEM CHAPEUZINHO NO "Ô"!', clue: 'MÁQUINA QUE ANDA E FALA!', readingGroup: 'dic' },
    { word: 'AVIÃO', syllables: ['A', 'VI', 'ÃO'], missingIndex: 2, options: ['ÃO', 'ÃE', 'OU', 'AU'], emoji: '✈️', category: 'dicionario', source: 'dicionario', hint: 'TERMINA COM "ÃO"', clue: 'VOA BEM ALTO NAS NUVENS!', readingGroup: 'dic' },
    { word: 'LEÃO', syllables: ['LE', 'ÃO'], missingIndex: 1, options: ['ÃO', 'ÃE', 'AU', 'AN'], emoji: '🦁', category: 'dicionario', source: 'dicionario', hint: 'TERMINA COM "ÃO"', clue: 'O REI DA SELVA!', readingGroup: 'dic' },
    { word: 'TUBARÃO', syllables: ['TU', 'BA', 'RÃO'], missingIndex: 2, options: ['RÃO', 'LÃO', 'MÃO', 'NÃO'], emoji: '🦈', category: 'dicionario', source: 'dicionario', hint: 'R + ÃO NO FINAL', clue: 'NADADOR FORTE COM DENTES NO MAR!', readingGroup: 'dic' },
    { word: 'VIOLÃO', syllables: ['VI', 'O', 'LÃO'], missingIndex: 2, options: ['LÃO', 'RÃO', 'LHÃO', 'NÃO'], emoji: '🎸', category: 'dicionario', source: 'dicionario', hint: 'L + ÃO NO FINAL', clue: 'INSTRUMENTO DE CORDAS!', readingGroup: 'dic' },
    { word: 'ABACAXI', syllables: ['A', 'BA', 'CA', 'XI'], missingIndex: 3, options: ['XI', 'CHI', 'SI', 'JI'], emoji: '🍍', category: 'dicionario', source: 'dicionario', hint: 'ESCREVE COM "X" NO FINAL!', clue: 'FRUTA COM COROA!', readingGroup: 'dic' },
    { word: 'PEIXE', syllables: ['PEI', 'XE'], missingIndex: 1, options: ['XE', 'CHE', 'SE', 'GE'], emoji: '🐟', category: 'dicionario', source: 'dicionario', hint: 'ESCREVE COM "X"', clue: 'NADA NO RIO E NO MAR!', readingGroup: 'dic' },
    { word: 'MELANCIA', syllables: ['ME', 'LAN', 'CIA'], missingIndex: 1, options: ['LAN', 'LA', 'LAM', 'LAR'], emoji: '🍉', category: 'dicionario', source: 'dicionario', hint: 'N ANTES DO "C"', clue: 'VERDE POR FORA E VERMELHA POR DENTRO!', readingGroup: 'dic' },
    { word: 'CENOURA', syllables: ['CE', 'NOU', 'RA'], missingIndex: 0, options: ['CE', 'SE', 'ZE', 'QUE'], emoji: '🥕', category: 'dicionario', source: 'dicionario', hint: 'COMEÇA COM "CE" (SOM DE S)', clue: 'COMIDA FAVORITA DO COELHO!', readingGroup: 'dic' },
    { word: 'MAÇÃ', syllables: ['MA', 'ÇÃ'], missingIndex: 1, options: ['ÇÃ', 'SÃ', 'ZÃ', 'CÃ'], emoji: '🍎', category: 'dicionario', source: 'dicionario', hint: 'C CEDILHA + Ã!', clue: 'FRUTA VERMELHA CROCANTE!', readingGroup: 'dic' }
];

// ==========================================
// DUELO DOS SONS (2 CARTAS FRENTE A FRENTE)
// ==========================================
window.RAFAEL_DUELS = [
    // L vs LH
    { word: 'MALHA', syllables: ['MA', 'LHA'], targetIndex: 1, correct: 'LHA', wrong: 'LA', duelTitle: 'L OU LH?', ruleTip: 'L + H dobra a língua no céu da boca: MA-LHA! (Sem H seria MALA de viagem.)', emoji: '🧶', category: 'h', source: 'laboratorio' },
    { word: 'GALHO', syllables: ['GA', 'LHO'], targetIndex: 1, correct: 'LHO', wrong: 'LO', duelTitle: 'L OU LH?', ruleTip: 'Com H vira GA-LHO da árvore! (Sem H seria o GALO que canta.)', emoji: '🌿', category: 'h', source: 'laboratorio' },
    { word: 'VELHA', syllables: ['VE', 'LHA'], targetIndex: 1, correct: 'LHA', wrong: 'LA', duelTitle: 'L OU LH?', ruleTip: 'Com H faz som de LHA: VE-LHA! (Sem H seria VELA de aniversário.)', emoji: '👵', category: 'h', source: 'laboratorio' },
    { word: 'TELHA', syllables: ['TE', 'LHA'], targetIndex: 1, correct: 'LHA', wrong: 'LA', duelTitle: 'L OU LH?', ruleTip: 'No telhado usamos TE-LHA com LH! (Sem H seria TELA de TV.)', emoji: '🏠', category: 'h', source: 'dicionario' },
    { word: 'BOLHA', syllables: ['BO', 'LHA'], targetIndex: 1, correct: 'LHA', wrong: 'LA', duelTitle: 'L OU LH?', ruleTip: 'BO-LHA de sabão tem LH! (Sem H seria BOLA de chutar.)', emoji: '🫧', category: 'h', source: 'nova' },
    { word: 'FOLHA', syllables: ['FO', 'LHA'], targetIndex: 1, correct: 'LHA', wrong: 'LA', duelTitle: 'L OU LH?', ruleTip: 'Na árvore nasce FO-LHA com L + H!', emoji: '🍃', category: 'h', source: 'nova' },

    // N vs NH
    { word: 'SONHO', syllables: ['SO', 'NHO'], targetIndex: 1, correct: 'NHO', wrong: 'NO', duelTitle: 'N OU NH?', ruleTip: 'N + H sobe pelo nariz: SO-NHO! (Sem H seria SONO de dormir.)', emoji: '💭', category: 'h', source: 'laboratorio' },
    { word: 'NINHO', syllables: ['NI', 'NHO'], targetIndex: 1, correct: 'NHO', wrong: 'NO', duelTitle: 'N OU NH?', ruleTip: 'Casa do passarinho é NI-NHO com N + H!', emoji: '🪺', category: 'h', source: 'dicionario' },
    { word: 'MINHOCA', syllables: ['MI', 'NHO', 'CA'], targetIndex: 1, correct: 'NHO', wrong: 'NO', duelTitle: 'N OU NH?', ruleTip: 'Com H vira MI-NHO-CA! Sem H ficaria "MINOCA"!', emoji: '🪱', category: 'h', source: 'dicionario' },
    { word: 'GALINHA', syllables: ['GA', 'LI', 'NHA'], targetIndex: 2, correct: 'NHA', wrong: 'NA', duelTitle: 'N OU NH?', ruleTip: 'O som de NHA sobe pelo nariz: GA-LI-NHA!', emoji: '🐔', category: 'h', source: 'nova' },
    { word: 'GOLFINHO', syllables: ['GOL', 'FI', 'NHO'], targetIndex: 2, correct: 'NHO', wrong: 'NO', duelTitle: 'N OU NH?', ruleTip: 'N + H faz NHO: GOL-FI-NHO!', emoji: '🐬', category: 'h', source: 'nova' },

    // C vs CH
    { word: 'CHAVE', syllables: ['CHA', 'VE'], targetIndex: 0, correct: 'CHA', wrong: 'CA', duelTitle: 'C OU CH?', ruleTip: 'C + H faz som de trenzinho/chuva: XÁ! (CHA-VE).', emoji: '🔑', category: 'h', source: 'laboratorio' },
    { word: 'BICHO', syllables: ['BI', 'CHO'], targetIndex: 1, correct: 'CHO', wrong: 'CO', duelTitle: 'C OU CH?', ruleTip: 'Com H vira BI-CHO! (Sem H seria BICO do passarinho.)', emoji: '🐾', category: 'h', source: 'laboratorio' },
    { word: 'CHUVA', syllables: ['CHU', 'VA'], targetIndex: 0, correct: 'CHU', wrong: 'CU', duelTitle: 'C OU CH?', ruleTip: 'C + H faz XHHH: CHU-VA!', emoji: '🌧️', category: 'h', source: 'nova' },
    { word: 'MOCHILA', syllables: ['MO', 'CHI', 'LA'], targetIndex: 1, correct: 'CHI', wrong: 'CI', duelTitle: 'C OU CH?', ruleTip: 'Com H faz som de XI: MO-CHI-LA!', emoji: '🎒', category: 'h', source: 'nova' },

    // R vs RR
    { word: 'CARRO', syllables: ['CA', 'RRO'], targetIndex: 1, correct: 'RRO', wrong: 'RO', duelTitle: '1 R OU 2 RR?', ruleTip: 'Som forte no meio de vogais precisa de 2 RR: CA-RRO! (1 R seria CARO.)', emoji: '🏎️', category: 'amigos', source: 'laboratorio' },
    { word: 'BEZERRO', syllables: ['BE', 'ZE', 'RRO'], targetIndex: 2, correct: 'RRO', wrong: 'RO', duelTitle: '1 R OU 2 RR?', ruleTip: 'Som forte na garganta: BE-ZE-RRO com dois RR!', emoji: '🐮', category: 'amigos', source: 'dicionario' },
    { word: 'CACHORRO', syllables: ['CA', 'CHO', 'RRO'], targetIndex: 2, correct: 'RRO', wrong: 'RO', duelTitle: '1 R OU 2 RR?', ruleTip: 'R forte entre vogais leva gêmeos RR: CA-CHO-RRO!', emoji: '🐶', category: 'amigos', source: 'nova' },
    { word: 'TORRE', syllables: ['TO', 'RRE'], targetIndex: 1, correct: 'RRE', wrong: 'RE', duelTitle: '1 R OU 2 RR?', ruleTip: 'TO-RRE tem som forte: dois RR!', emoji: '🗼', category: 'amigos', source: 'nova' },
    { word: 'MURO', syllables: ['MU', 'RO'], targetIndex: 1, correct: 'RO', wrong: 'RRO', duelTitle: '1 R OU 2 RR?', ruleTip: 'A língua treme fraquinho em MU-RO: apenas 1 R!', emoji: '🧱', category: 'amigos', source: 'laboratorio' },

    // S vs SS
    { word: 'PÁSSARO', syllables: ['PÁ', 'SSA', 'RO'], targetIndex: 1, correct: 'SSA', wrong: 'SA', duelTitle: '1 S OU 2 SS?', ruleTip: 'Para assobiar forte no meio, chamamos os gêmeos SS: PÁ-SSA-RO!', emoji: '🐦', category: 'amigos', source: 'dicionario' },
    { word: 'DINOSSAURO', syllables: ['DI', 'NO', 'SSAU', 'RO'], targetIndex: 2, correct: 'SSAU', wrong: 'SAU', duelTitle: '1 S OU 2 SS?', ruleTip: 'Dois SS mantêm o som forte: DI-NO-SSAU-RO!', emoji: '🦖', category: 'amigos', source: 'dicionario' },
    { word: 'VASSOURA', syllables: ['VA', 'SSOU', 'RA'], targetIndex: 1, correct: 'SSOU', wrong: 'SOU', duelTitle: '1 S OU 2 SS?', ruleTip: 'VA-SSOU-RA tem som forte de S: dois SS!', emoji: '🧹', category: 'amigos', source: 'nova' },
    { word: 'CASA', syllables: ['CA', 'SA'], targetIndex: 1, correct: 'SA', wrong: 'SSA', duelTitle: '1 S OU 2 SS?', ruleTip: 'Em CA-SA tem som de abelhinha ZZZ: apenas 1 S!', emoji: '🏠', category: 'amigos', source: 'dicionario' },
    { word: 'RAPOSA', syllables: ['RA', 'PO', 'SA'], targetIndex: 2, correct: 'SA', wrong: 'SSA', duelTitle: '1 S OU 2 SS?', ruleTip: 'Em RA-PO-SA o S faz som de ZZZ: apenas 1 S!', emoji: '🦊', category: 'amigos', source: 'nova' },

    // M vs N (Regra P e B)
    { word: 'TAMPA', syllables: ['TAM', 'PA'], targetIndex: 0, correct: 'TAM', wrong: 'TAN', duelTitle: 'M OU N ANTES DO P?', ruleTip: 'Antes dos irmãos P e B, quem dá a mão é o M: TAM-PA!', emoji: '🍲', category: 'vogal', source: 'laboratorio' },
    { word: 'BOMBEIRO', syllables: ['BOM', 'BEI', 'RO'], targetIndex: 0, correct: 'BOM', wrong: 'BON', duelTitle: 'M OU N ANTES DO B?', ruleTip: 'A próxima letra é B! Então usamos M: BOM-BEI-RO!', emoji: '🚒', category: 'vogal', source: 'laboratorio' },
    { word: 'TAMBOR', syllables: ['TAM', 'BOR'], targetIndex: 0, correct: 'TAM', wrong: 'TAN', duelTitle: 'M OU N ANTES DO B?', ruleTip: 'Antes do irmão B, sempre entra o M: TAM-BOR!', emoji: '🥁', category: 'vogal', source: 'nova' },
    { word: 'DENTE', syllables: ['DEN', 'TE'], targetIndex: 0, correct: 'DEN', wrong: 'DEM', duelTitle: 'M OU N ANTES DO T?', ruleTip: 'A próxima letra é T (não é P nem B!). Então usamos N: DEN-TE!', emoji: '🦷', category: 'vogal', source: 'dicionario' },
    { word: 'PANDA', syllables: ['PAN', 'DA'], targetIndex: 0, correct: 'PAN', wrong: 'PAM', duelTitle: 'M OU N ANTES DO D?', ruleTip: 'A próxima letra é D (não é P nem B!). Então usamos N: PAN-DA!', emoji: '🐼', category: 'vogal', source: 'nova' },

    // CV vs CCV (R / L intrometido)
    { word: 'PRATO', syllables: ['PRA', 'TO'], targetIndex: 0, correct: 'PRA', wrong: 'PA', duelTitle: 'PA OU PRA?', ruleTip: 'O R entrou no meio do P e do A: PRA-TO! (Sem R seria PATO!)', emoji: '🍽️', category: 'encontros', source: 'nova' },
    { word: 'FRUTA', syllables: ['FRU', 'TA'], targetIndex: 0, correct: 'FRU', wrong: 'FU', duelTitle: 'FU OU FRU?', ruleTip: 'F + R + U faz FRU: FRU-TA!', emoji: '🍎', category: 'encontros', source: 'nova' },
    { word: 'DRAGÃO', syllables: ['DRA', 'GÃO'], targetIndex: 0, correct: 'DRA', wrong: 'DA', duelTitle: 'DA OU DRA?', ruleTip: 'O R entra depois do D: DRA-GÃO!', emoji: '🐉', category: 'encontros', source: 'nova' },
    { word: 'PLANO', syllables: ['PLA', 'NO'], targetIndex: 0, correct: 'PLA', wrong: 'PA', duelTitle: 'PA OU PLA?', ruleTip: 'O L entra depois do P: PLA-NO! (Sem L seria PANO.)', emoji: '🗺️', category: 'encontros', source: 'nova' },
    { word: 'BLOCO', syllables: ['BLO', 'CO'], targetIndex: 0, correct: 'BLO', wrong: 'BO', duelTitle: 'BO OU BLO?', ruleTip: 'B + L + O faz BLO: BLO-CO!', emoji: '🧱', category: 'encontros', source: 'nova' }
];

// ==========================================
// DETETIVE DE PALAVRAS (ACHAR E CONSERTAR A SÍLABA INTRUSA)
// ==========================================
window.RAFAEL_DETECTIVE = [
    { word: 'COELHO', syllables: ['CO', 'E', 'LHO'], errorIndex: 2, wrongSyllable: 'LO', fixOptions: ['LHO', 'LO', 'NHO'], emoji: '🐰', category: 'h', source: 'dicionario', explanation: 'FALTAVA O "H"! CO-E-LHO USA LH.' },
    { word: 'MINHOCA', syllables: ['MI', 'NHO', 'CA'], errorIndex: 1, wrongSyllable: 'NO', fixOptions: ['NHO', 'NO', 'LHO'], emoji: '🪱', category: 'h', source: 'dicionario', explanation: 'FALTAVA O "H" NO NARIZ: MI-NHO-CA!' },
    { word: 'FOLHA', syllables: ['FO', 'LHA'], errorIndex: 1, wrongSyllable: 'LA', fixOptions: ['LHA', 'LA', 'NHA'], emoji: '🍃', category: 'h', source: 'nova', explanation: 'L + H FAZ "LHA": FO-LHA!' },
    { word: 'ABELHA', syllables: ['A', 'BE', 'LHA'], errorIndex: 2, wrongSyllable: 'LA', fixOptions: ['LHA', 'LA', 'CHA'], emoji: '🐝', category: 'h', source: 'nova', explanation: 'A-BE-LHA TEM "LH" NO FINAL!' },
    { word: 'GALINHA', syllables: ['GA', 'LI', 'NHA'], errorIndex: 2, wrongSyllable: 'NA', fixOptions: ['NHA', 'NA', 'LHA'], emoji: '🐔', category: 'h', source: 'nova', explanation: 'GA-LI-NHA PRECISA DO "H": NHA!' },
    { word: 'CHAVE', syllables: ['CHA', 'VE'], errorIndex: 0, wrongSyllable: 'CA', fixOptions: ['CHA', 'CA', 'SA'], emoji: '🔑', category: 'h', source: 'laboratorio', explanation: 'C + H FAZ SOM DE XHHH: CHA-VE!' },
    { word: 'MOCHILA', syllables: ['MO', 'CHI', 'LA'], errorIndex: 1, wrongSyllable: 'CI', fixOptions: ['CHI', 'CI', 'SI'], emoji: '🎒', category: 'h', source: 'nova', explanation: 'MO-CHI-LA USA "CH" PARA FAZER SOM DE XI!' },

    { word: 'GARFO', syllables: ['GAR', 'FO'], errorIndex: 0, wrongSyllable: 'GA', fixOptions: ['GAR', 'GA', 'GAS'], emoji: '🍴', category: 'vogal', source: 'dicionario', explanation: 'FALTAVA O MOTORZINHO "R": GAR-FO!' },
    { word: 'PORTA', syllables: ['POR', 'TA'], errorIndex: 0, wrongSyllable: 'PO', fixOptions: ['POR', 'PO', 'POS'], emoji: '🚪', category: 'vogal', source: 'dicionario', explanation: 'FALTAVA O "R" NO FINAL: POR-TA!' },
    { word: 'CASTELO', syllables: ['CAS', 'TE', 'LO'], errorIndex: 0, wrongSyllable: 'CA', fixOptions: ['CAS', 'CA', 'CAR'], emoji: '🏰', category: 'vogal', source: 'laboratorio', explanation: 'FALTAVA O "S" ASSOBIANDO: CAS-TE-LO!' },
    { word: 'ESCADA', syllables: ['ES', 'CA', 'DA'], errorIndex: 0, wrongSyllable: 'SE', fixOptions: ['ES', 'SE', 'EC'], emoji: '🪜', category: 'vogal', source: 'laboratorio', explanation: 'A VOGAL "E" VEM NA FRENTE: ES-CA-DA!' },
    { word: 'TAMPA', syllables: ['TAM', 'PA'], errorIndex: 0, wrongSyllable: 'TAN', fixOptions: ['TAM', 'TAN', 'TA'], emoji: '🍲', category: 'vogal', source: 'laboratorio', explanation: 'ANTES DO "P", USAMOS "M": TAM-PA!' },
    { word: 'BOMBEIRO', syllables: ['BOM', 'BEI', 'RO'], errorIndex: 0, wrongSyllable: 'BON', fixOptions: ['BOM', 'BON', 'BO'], emoji: '🚒', category: 'vogal', source: 'laboratorio', explanation: 'ANTES DO "B", USAMOS "M": BOM-BEI-RO!' },
    { word: 'TAMBOR', syllables: ['TAM', 'BOR'], errorIndex: 0, wrongSyllable: 'TAN', fixOptions: ['TAM', 'TAN', 'TA'], emoji: '🥁', category: 'vogal', source: 'nova', explanation: 'ANTES DO "B", ENTRA O "M": TAM-BOR!' },
    { word: 'DENTE', syllables: ['DEN', 'TE'], errorIndex: 0, wrongSyllable: 'DEM', fixOptions: ['DEN', 'DEM', 'DE'], emoji: '🦷', category: 'vogal', source: 'dicionario', explanation: 'ANTES DO "T", USAMOS "N": DEN-TE!' },
    { word: 'AZUL', syllables: ['A', 'ZUL'], errorIndex: 1, wrongSyllable: 'ZU', fixOptions: ['ZUL', 'ZU', 'ZUR'], emoji: '🔵', category: 'vogal', source: 'dicionario', explanation: 'A-ZUL TERMINA COM "L" (SOM DE U)!' },

    { word: 'CARRO', syllables: ['CA', 'RRO'], errorIndex: 1, wrongSyllable: 'RO', fixOptions: ['RRO', 'RO', 'LO'], emoji: '🏎️', category: 'amigos', source: 'laboratorio', explanation: 'CARRO PRECISA DE DOIS "RR" FORTES!' },
    { word: 'CACHORRO', syllables: ['CA', 'CHO', 'RRO'], errorIndex: 2, wrongSyllable: 'RO', fixOptions: ['RRO', 'RO', 'RRA'], emoji: '🐶', category: 'amigos', source: 'nova', explanation: 'CA-CHO-RRO USA DOIS "RR"!' },
    { word: 'PÁSSARO', syllables: ['PÁ', 'SSA', 'RO'], errorIndex: 1, wrongSyllable: 'SA', fixOptions: ['SSA', 'SA', 'ZA'], emoji: '🐦', category: 'amigos', source: 'dicionario', explanation: 'PÁ-SSA-RO USA DOIS "SS" FORTES!' },
    { word: 'DINOSSAURO', syllables: ['DI', 'NO', 'SSAU', 'RO'], errorIndex: 2, wrongSyllable: 'SAU', fixOptions: ['SSAU', 'SAU', 'ZAU'], emoji: '🦖', category: 'amigos', source: 'dicionario', explanation: 'DI-NO-SSAU-RO TEM GÊMEOS "SS"!' },
    { word: 'QUEIJO', syllables: ['QUEI', 'JO'], errorIndex: 0, wrongSyllable: 'CEI', fixOptions: ['QUEI', 'CEI', 'GEI'], emoji: '🧀', category: 'amigos', source: 'dicionario', explanation: 'O "U" SEMPRE ANDA COM O "Q": QUEI-JO!' },
    { word: 'FOGUETE', syllables: ['FO', 'GUE', 'TE'], errorIndex: 1, wrongSyllable: 'GE', fixOptions: ['GUE', 'GE', 'QUE'], emoji: '🚀', category: 'amigos', source: 'nova', explanation: 'SEM O "U" VIRARIA "FOGETE"! É FO-GUE-TE!' },

    { word: 'TIGRE', syllables: ['TI', 'GRE'], errorIndex: 1, wrongSyllable: 'GE', fixOptions: ['GRE', 'GE', 'GUE'], emoji: '🐯', category: 'encontros', source: 'dicionario', explanation: 'FALTAVA O "R" INTROMETIDO: TI-GRE!' },
    { word: 'ZEBRA', syllables: ['ZE', 'BRA'], errorIndex: 1, wrongSyllable: 'BA', fixOptions: ['BRA', 'BA', 'BLA'], emoji: '🦓', category: 'encontros', source: 'dicionario', explanation: 'FALTAVA O "R" DEPOIS DO "B": ZE-BRA!' },
    { word: 'DRAGÃO', syllables: ['DRA', 'GÃO'], errorIndex: 0, wrongSyllable: 'DA', fixOptions: ['DRA', 'DA', 'BRA'], emoji: '🐉', category: 'encontros', source: 'nova', explanation: 'D + R + A FORMA DRA-GÃO!' },
    { word: 'ESTRELA', syllables: ['ES', 'TRE', 'LA'], errorIndex: 1, wrongSyllable: 'TE', fixOptions: ['TRE', 'TE', 'TLE'], emoji: '⭐', category: 'encontros', source: 'nova', explanation: 'ES-TRE-LA TEM O "R" NO MEIO DE T E E!' },
    { word: 'BICICLETA', syllables: ['BI', 'CI', 'CLE', 'TA'], errorIndex: 2, wrongSyllable: 'CE', fixOptions: ['CLE', 'CE', 'CRE'], emoji: '🚲', category: 'encontros', source: 'dicionario', explanation: 'FALTAVA O "L": BI-CI-CLE-TA!' },
    { word: 'PLANETA', syllables: ['PLA', 'NE', 'TA'], errorIndex: 0, wrongSyllable: 'PA', fixOptions: ['PLA', 'PA', 'PRA'], emoji: '🪐', category: 'encontros', source: 'nova', explanation: 'P + L + A FORMA PLA-NE-TA!' },
    { word: 'COBRA', syllables: ['CO', 'BRA'], errorIndex: 1, wrongSyllable: 'BA', fixOptions: ['BRA', 'BA', 'BLA'], emoji: '🐍', category: 'encontros', source: 'nova', explanation: 'B + R + A FORMA CO-BRA!' },
    { word: 'PEDRA', syllables: ['PE', 'DRA'], errorIndex: 1, wrongSyllable: 'DA', fixOptions: ['DRA', 'DA', 'TRA'], emoji: '🪨', category: 'encontros', source: 'nova', explanation: 'D + R + A FORMA PE-DRA!' }
];

// ==========================================
// MÓDULO 7: ENCONTROS CONSONANTAIS (R E L INTROMETIDOS)
// ==========================================
window.RAFAEL_ENCONTROS_DATA = {
    'R': {
        badge: 'EXPERIÊNCIA COM "R" INTROMETIDO (BR, CR, DR, FR, GR, PR, TR, VR)',
        title: 'O "R" PULA NO MEIO DA SÍLABA: BRA, CRA, DRA, PRA, TRA!',
        desc: 'Rafael, você já conhece TIGRE, ZEBRA, LIVRO e QUATRO! Quando o R entra logo depois de outra consoante, ele dá um pulinho rapidinho na língua e cria uma palavra nova!',
        syllables: ['BRA', 'CRA', 'DRA', 'FRA', 'GRA', 'PRA', 'TRA', 'VRA'],
        pairs: [
            {
                without: { word: 'PATO', syllables: ['PA', 'TO'], emoji: '🦆', meaning: 'PATO QUE NADA NO LAGO' },
                withM:   { word: 'PRATO', syllables: ['PRA', 'TO'], emoji: '🍽️', meaning: 'PRATO PARA COMER COMIDA!' },
                targetIndex: 0
            },
            {
                without: { word: 'FIO', syllables: ['FI', 'O'], emoji: '🧵', meaning: 'FIO DE LINHA OU CABO' },
                withM:   { word: 'FRIO', syllables: ['FRI', 'O'], emoji: '🥶', meaning: 'TEMPO GELADO DE INVERNO!' },
                targetIndex: 0
            },
            {
                without: { word: 'BOCA', syllables: ['BO', 'CA'], emoji: '👄', meaning: 'BOCA PARA FALAR E SORRIR' },
                withM:   { word: 'BROCA', syllables: ['BRO', 'CA'], emoji: '🛠️', meaning: 'PONTA QUE FURA PAREDE!' },
                targetIndex: 0
            },
            {
                without: { word: 'TIO', syllables: ['TI', 'O'], emoji: '👨', meaning: 'IRMÃO DO PAPAI OU DA MAMÃE' },
                withM:   { word: 'TRIO', syllables: ['TRI', 'O'], emoji: '3️⃣', meaning: 'GRUPO DE TRÊS AMIGOS!' },
                targetIndex: 0
            },
            {
                without: { word: 'FACA', syllables: ['FA', 'CA'], emoji: '🍴', meaning: 'FACA DE PASSAR MANTEIGA' },
                withM:   { word: 'FRACA', syllables: ['FRA', 'CA'], emoji: '🪶', meaning: 'COM POUCA FORÇA (LEVE)!' },
                targetIndex: 0
            },
            {
                without: { word: 'BOTA', syllables: ['BO', 'TA'], emoji: '👢', meaning: 'BOTA DE ANDAR NA CHUVA' },
                withM:   { word: 'BROTA', syllables: ['BRO', 'TA'], emoji: '🌱', meaning: 'PLANTINHA QUE NASCE DA TERRA!' },
                targetIndex: 0
            }
        ],
        words: [
            { word: 'TIGRE', syllables: ['TI', 'GRE'], emoji: '🐯', trick: 'GR EM GRE', source: 'dicionario' },
            { word: 'ZEBRA', syllables: ['ZE', 'BRA'], emoji: '🦓', trick: 'BR EM BRA', source: 'dicionario' },
            { word: 'LIVRO', syllables: ['LI', 'VRO'], emoji: '📘', trick: 'VR EM VRO', source: 'dicionario' },
            { word: 'QUATRO', syllables: ['QUA', 'TRO'], emoji: '4️⃣', trick: 'TR EM TRO', source: 'dicionario' },
            { word: 'QUADRO', syllables: ['QUA', 'DRO'], emoji: '🖼️', trick: 'DR EM DRO', source: 'dicionario' },
            { word: 'XADREZ', syllables: ['XA', 'DREZ'], emoji: '♟️', trick: 'DR EM DREZ', source: 'dicionario' },
            { word: 'DRAGÃO', syllables: ['DRA', 'GÃO'], emoji: '🐉', trick: 'DR EM DRA', source: 'nova' },
            { word: 'TRATOR', syllables: ['TRA', 'TOR'], emoji: '🚜', trick: 'TR EM TRA', source: 'nova' },
            { word: 'BRUXA', syllables: ['BRU', 'XA'], emoji: '🧙‍♀️', trick: 'BR EM BRU', source: 'nova' },
            { word: 'COBRA', syllables: ['CO', 'BRA'], emoji: '🐍', trick: 'BR EM BRA', source: 'nova' },
            { word: 'PEDRA', syllables: ['PE', 'DRA'], emoji: '🪨', trick: 'DR EM DRA', source: 'nova' },
            { word: 'GRILO', syllables: ['GRI', 'LO'], emoji: '🦗', trick: 'GR EM GRI', source: 'nova' },
            { word: 'FRUTA', syllables: ['FRU', 'TA'], emoji: '🍎', trick: 'FR EM FRU', source: 'nova' },
            { word: 'ESTRELA', syllables: ['ES', 'TRE', 'LA'], emoji: '⭐', trick: 'TR EM TRE', source: 'nova' }
        ]
    },
    'L': {
        badge: 'EXPERIÊNCIA COM "L" INTROMETIDO (BL, CL, FL, GL, PL)',
        title: 'O "L" ENTRA NO MEIO DA SÍLABA: BLA, CLA, FLA, GLA, PLA!',
        desc: 'Igual em BICICLETA (BI-CI-CLE-TA)! Quando o L entra depois de B, C, F, G ou P, a língua dá um toquinho no céu da boca bem rápido!',
        syllables: ['BLA', 'CLA', 'FLA', 'GLA', 'PLA', 'BLE', 'CLI', 'FLO', 'PLU'],
        pairs: [
            {
                without: { word: 'PANO', syllables: ['PA', 'NO'], emoji: '🧻', meaning: 'PANO DE LIMPAR A MESA' },
                withM:   { word: 'PLANO', syllables: ['PLA', 'NO'], emoji: '🗺️', meaning: 'UM PLANO SECRETO OU MAPA!' },
                targetIndex: 0
            },
            {
                without: { word: 'PACA', syllables: ['PA', 'CA'], emoji: '🐾', meaning: 'PACA, UM BICHINHO DA MATA' },
                withM:   { word: 'PLACA', syllables: ['PLA', 'CA'], emoji: '🛑', meaning: 'PLACA DE SINAL NA RUA!' },
                targetIndex: 0
            },
            {
                without: { word: 'FOCO', syllables: ['FO', 'CO'], emoji: '🎯', meaning: 'PRESTAR BASTANTE ATENÇÃO' },
                withM:   { word: 'FLOCO', syllables: ['FLO', 'CO'], emoji: '❄️', meaning: 'FLOCO DE NEVE GELADINHO!' },
                targetIndex: 0
            },
            {
                without: { word: 'CARA', syllables: ['CA', 'RA'], emoji: '😊', meaning: 'ROSTO / CARA ALEGRE' },
                withM:   { word: 'CLARA', syllables: ['CLA', 'RA'], emoji: '🥚', meaning: 'CLARA DO OVO OU BEM CLARINHA!' },
                targetIndex: 0
            }
        ],
        words: [
            { word: 'BICICLETA', syllables: ['BI', 'CI', 'CLE', 'TA'], emoji: '🚲', trick: 'CL EM CLE', source: 'dicionario' },
            { word: 'PLANETA', syllables: ['PLA', 'NE', 'TA'], emoji: '🪐', trick: 'PL EM PLA', source: 'nova' },
            { word: 'FLORESTA', syllables: ['FLO', 'RES', 'TA'], emoji: '🌲', trick: 'FL EM FLO', source: 'nova' },
            { word: 'BLOCO', syllables: ['BLO', 'CO'], emoji: '🧱', trick: 'BL EM BLO', source: 'nova' },
            { word: 'PLACA', syllables: ['PLA', 'CA'], emoji: '🛑', trick: 'PL EM PLA', source: 'nova' },
            { word: 'FLAUTA', syllables: ['FLAU', 'TA'], emoji: '🪈', trick: 'FL EM FLAU', source: 'nova' },
            { word: 'FLECHA', syllables: ['FLE', 'CHA'], emoji: '🏹', trick: 'FL EM FLE', source: 'nova' },
            { word: 'GLOBO', syllables: ['GLO', 'BO'], emoji: '🌍', trick: 'GL EM GLO', source: 'nova' }
        ]
    }
};

// ==========================================
// MAPAS FONÉTICOS ADICIONAIS (PT-BR)
// ==========================================
window.RAFAEL_LETTER_SPEECH_MAP = {
    'A': 'Á', 'Á': 'Á', 'Â': 'Â', 'Ã': 'Ã', 'À': 'Á',
    'B': 'Bê',
    'C': 'Cê', 'Ç': 'Cê cedilha',
    'D': 'Dê',
    'E': 'É', 'É': 'É', 'Ê': 'Ê',
    'F': 'Éfe',
    'G': 'Gê',
    'H': 'Agá',
    'I': 'Í', 'Í': 'Í',
    'J': 'Jóta',
    'K': 'Cá',
    'L': 'Éle',
    'M': 'Ême',
    'N': 'Êne',
    'O': 'Ó', 'Ó': 'Ó', 'Ô': 'Ô', 'Õ': 'Õ',
    'P': 'Pê',
    'Q': 'Quê',
    'R': 'Érre',
    'S': 'Ésse',
    'T': 'Tê',
    'U': 'Ú', 'Ú': 'Ú',
    'V': 'Vê',
    'W': 'Dáblio',
    'X': 'Xis',
    'Y': 'Ípsilon',
    'Z': 'Zê'
};

window.RAFAEL_EXTRA_PHONETIC_MAP = {
    // Encontros com R
    'BRA': 'brá', 'BRE': 'bré', 'BRI': 'brí', 'BRO': 'bró', 'BRU': 'brú',
    'CRA': 'crá', 'CRE': 'cré', 'CRI': 'crí', 'CRO': 'cró', 'CRU': 'crú',
    'DRA': 'drá', 'DRE': 'dré', 'DREZ': 'dréz', 'DRI': 'drí', 'DRO': 'dró', 'DRU': 'drú',
    'FRA': 'frá', 'FRE': 'fré', 'FRI': 'frí', 'FRO': 'fró', 'FRU': 'frú',
    'GRA': 'grá', 'GRE': 'gré', 'GRI': 'grí', 'GRO': 'gró', 'GRU': 'grú',
    'PRA': 'prá', 'PRE': 'pré', 'PRI': 'prí', 'PRO': 'pró', 'PRU': 'prú',
    'TRA': 'trá', 'TRE': 'tré', 'TREM': 'trêm', 'TRI': 'trí', 'TRO': 'tró', 'TRU': 'trú',
    'VRA': 'vrá', 'VRE': 'vré', 'VRI': 'vrí', 'VRO': 'vró', 'VRU': 'vrú',
    // Encontros com L
    'BLA': 'blá', 'BLE': 'blé', 'BLI': 'blí', 'BLO': 'bló', 'BLU': 'blú',
    'CLA': 'clá', 'CLE': 'clé', 'CLI': 'clí', 'CLO': 'cló', 'CLU': 'clú',
    'FLA': 'flá', 'FLAU': 'fláu', 'FLE': 'flé', 'FLI': 'flí', 'FLO': 'fló', 'FLU': 'flú',
    'GLA': 'glá', 'GLE': 'glé', 'GLI': 'glí', 'GLO': 'gló', 'GLU': 'glú',
    'PLA': 'plá', 'PLE': 'plé', 'PLI': 'plí', 'PLO': 'pló', 'PLU': 'plú',
    // Sílabas travadas / comuns do banco
    'BAR': 'bár', 'MAR': 'már', 'TAR': 'tár', 'PAR': 'pár', 'CAR': 'cár',
    'FOR': 'fór', 'SOR': 'sór', 'BOR': 'bór', 'COR': 'cór', 'TOR': 'tór', 'JOR': 'jór',
    'ÁR': 'ár', 'FER': 'fér', 'VER': 'vér', 'PER': 'pér', 'TER': 'tér',
    'CAS': 'cás', 'FES': 'fés', 'RES': 'rés', 'MOS': 'mós', 'FUS': 'fús', 'PIS': 'pís',
    'DEN': 'dên', 'RAN': 'rãn', 'MAN': 'mãn', 'CIN': 'sîn', 'FAN': 'fãn', 'PAN': 'pãn', 'PON': 'põn', 'LAN': 'lãn',
    'TAM': 'tãm', 'BOM': 'bõm', 'LÂM': 'lãm',
    'SOL': 'sóu', 'ZUL': 'zúu', 'VUL': 'vúu', 'NAL': 'náu', 'BAL': 'báu', 'COL': 'cóu', 'NEL': 'néu', 'GOL': 'góu',
    'SSAU': 'ssáu', 'SAU': 'sáu', 'SSOL': 'ssóu', 'SSOU': 'ssóu',
    'NHÃO': 'nhãu', 'LHÃO': 'lhãu', 'GÃO': 'gãu', 'RÃO': 'rãu', 'LÃO': 'lãu', 'CÃO': 'cãu', 'MÃO': 'mãu',
    'QUEI': 'quêi', 'PEI': 'pêi', 'BEI': 'bêi', 'PÉU': 'péu',
    'ÇÃ': 'ssã', 'ÇO': 'sso', 'CE': 'sê', 'CI': 'sí', 'GI': 'jí',
    'HI': 'í', 'HE': 'é', 'HO': 'ó', 'HA': 'á', 'HU': 'ú',
    'BA': 'bá', 'BE': 'bé', 'BO': 'bó', 'BU': 'bú',
    'CA': 'cá', 'CO': 'có', 'CU': 'cú',
    'DA': 'dá', 'DE': 'dé', 'DI': 'dí', 'DO': 'dó', 'DU': 'dú',
    'FE': 'fé', 'FU': 'fú',
    'GE': 'jé', 'GO': 'gó', 'GU': 'gú',
    'JA': 'já', 'JO': 'jó', 'JU': 'jú',
    'LA': 'lá', 'LE': 'lé', 'LI': 'lí', 'LU': 'lú',
    'ME': 'mé', 'MO': 'mó', 'MU': 'mú',
    'NE': 'né', 'NU': 'nú',
    'PA': 'pá', 'PÁ': 'pá', 'PE': 'pé', 'PÊ': 'pê', 'PI': 'pí', 'PO': 'pó', 'PÓ': 'pó', 'PU': 'pú',
    'RÉ': 'ré', 'BÔ': 'bô', 'XA': 'xá', 'XE': 'xé', 'XI': 'xí', 'XO': 'xó', 'XU': 'xú',
    'ZE': 'zé', 'ZO': 'zó', 'ZU': 'zú'
};
