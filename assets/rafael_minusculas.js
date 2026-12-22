// ==========================================
// MÁQUINA DAS LETRAS MINÚSCULAS DO RAFAEL
// Motor de morphing vetorial SVG (A -> a / ɑ), Guarda-Roupa de Fontes e 3 Jogos Randomizados
// 100% compatível com GitHub Pages (sem módulos ES)
// ==========================================

(function () {
    'use strict';

    // ==========================================
    // 1. AUXILIARES GEOMÉTRICOS (SEGMENTOS CÚBICOS BÉZIER)
    // ==========================================
    // Cada segmento é um array de 8 números: [x0, y0, cx1, cy1, cx2, cy2, x1, y1]
    function segLine(x0, y0, x1, y1) {
        return [
            x0, y0,
            x0 + (x1 - x0) / 3, y0 + (y1 - y0) / 3,
            x0 + (2 * (x1 - x0)) / 3, y0 + (2 * (y1 - y0)) / 3,
            x1, y1
        ];
    }

    function segCurve(x0, y0, cx1, cy1, cx2, cy2, x1, y1) {
        return [x0, y0, cx1, cy1, cx2, cy2, x1, y1];
    }

    // Arco elíptico dividido em N segmentos cúbicos (<= 90° cada) para interpolação exata
    function segArc(cx, cy, rx, ry, a0Deg, a1Deg, parts) {
        const diff = a1Deg - a0Deg;
        const n = parts || Math.max(1, Math.ceil(Math.abs(diff) / 90));
        const segs = [];
        for (let i = 0; i < n; i++) {
            const t0 = ((a0Deg + (diff * i) / n) * Math.PI) / 180;
            const t1 = ((a0Deg + (diff * (i + 1)) / n) * Math.PI) / 180;
            const dt = t1 - t0;
            const k = (4 / 3) * Math.tan(dt / 4);
            const c0 = Math.cos(t0), s0 = Math.sin(t0);
            const c1 = Math.cos(t1), s1 = Math.sin(t1);
            const x0 = cx + rx * c0, y0 = cy + ry * s0;
            const x1 = cx + rx * c1, y1 = cy + ry * s1;
            const cx1 = x0 - k * rx * s0, cy1 = y0 + k * ry * c0;
            const cx2 = x1 + k * rx * s1, cy2 = y1 - k * ry * c1;
            segs.push([x0, y0, cx1, cy1, cx2, cy2, x1, y1]);
        }
        return segs;
    }

    // Círculo completo com 4 segmentos cúbicos
    function segCircle(cx, cy, rx, ry, startDeg) {
        const s = typeof startDeg === 'number' ? startDeg : 0;
        return segArc(cx, cy, rx, ry, s, s + 360, 4);
    }

    function strokeDef(fromSegs, toSegs, opts) {
        const o = opts || {};
        return {
            type: 'path',
            from: fromSegs,
            to: toSegs,
            color: o.color || '#4F46E5',
            fromOpacity: typeof o.fromOpacity === 'number' ? o.fromOpacity : 1,
            toOpacity: typeof o.toOpacity === 'number' ? o.toOpacity : 1,
            width: o.width || 13
        };
    }

    function dotDef(fromArr, toArr, color) {
        return {
            type: 'dot',
            from: fromArr, // [cx, cy, r, opacity]
            to: toArr,
            color: color || '#F59E0B'
        };
    }

    function lerp(a, b, t) {
        return a + (b - a) * t;
    }

    function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function segsToPathD(fromSegs, toSegs, t) {
        if (!fromSegs.length) return '';
        const x0 = lerp(fromSegs[0][0], toSegs[0][0], t);
        const y0 = lerp(fromSegs[0][1], toSegs[0][1], t);
        let d = `M ${x0.toFixed(2)} ${y0.toFixed(2)}`;
        for (let i = 0; i < fromSegs.length; i++) {
            const f = fromSegs[i];
            const g = toSegs[i];
            d += ` C ${lerp(f[2], g[2], t).toFixed(2)} ${lerp(f[3], g[3], t).toFixed(2)}, ${lerp(f[4], g[4], t).toFixed(2)} ${lerp(f[5], g[5], t).toFixed(2)}, ${lerp(f[6], g[6], t).toFixed(2)} ${lerp(f[7], g[7], t).toFixed(2)}`;
        }
        return d;
    }

    // Cores didáticas para o morphing
    const C_MAIN = '#4F46E5';   // índigo — traço que se transforma
    const C_FADE = '#F43F5E';   // coral — parte que some na minúscula
    const C_NEW  = '#F59E0B';   // âmbar — parte nova mágica (pingo, rabinho, boné)

    // ==========================================
    // 2. FONTES REAIS ("GUARDA-ROUPA DAS LETRAS")
    // ==========================================
    const FONT_STYLES = [
        { id: 'escolar',  label: 'CADERNO',  family: "'Andika', sans-serif",        badgeCls: 'bg-emerald-100 text-emerald-800', note: 'Letra redondinha de escola' },
        { id: 'livro',    label: 'LIVRO',    family: "'Merriweather', serif",       badgeCls: 'bg-amber-100 text-amber-900',     note: 'Com serifas (tracinhos), igual livro' },
        { id: 'tela',     label: 'TELA',     family: "'Roboto', sans-serif",        badgeCls: 'bg-sky-100 text-sky-800',         note: 'Moderna, de celular e placa' },
        { id: 'infantil', label: 'INFANTIL', family: "'Fredoka', sans-serif",       badgeCls: 'bg-purple-100 text-purple-800',   note: 'Gordinha e arredondada' }
    ];

    // ==========================================
    // 3. DEFINIÇÃO DAS 26 LETRAS (A..Z) COM MORPHING VETORIAL
    // Linhas de caderno (viewBox 200x200): topo=36, meio=88, base=152, subsolo=186
    // ==========================================
    const LETTERS_DATA = {
        A: {
            upper: 'A', lower: 'a', group: 'camaleoas', isMirror: false,
            story: 'O "A" é o rei do disfarce! Nos cadernos ele vira uma bolinha redondinha com rabinho (ɑ). Nos livros ele põe um boné por cima (a)!',
            tip: 'TEM 2 ROUPAS FAMOSAS: ɑ (CADERNO) E a (LIVRO)!',
            exampleWord: 'ARANHA', exampleEmoji: '🕷️',
            confusables: ['O', 'D', 'E', 'Q', 'G'],
            variants: {
                livro: {
                    label: '📖 LIVRO (COM BONÉ)',
                    strokes: [
                        // Perna esquerda vira o boné/teto curvado do "a" de livro
                        strokeDef(
                            [segLine(100, 36, 62, 152)],
                            [segCurve(76, 98, 86, 82, 126, 82, 126, 108)],
                            { color: C_NEW }
                        ),
                        // Perna direita vira haste direita do "a"
                        strokeDef(
                            [segLine(100, 36, 138, 152)],
                            [segLine(126, 108, 126, 152)],
                            { color: C_MAIN }
                        ),
                        // Travessa do meio vira barriguinha oval fechada embaixo (4 arcos contínuos de 90°)
                        strokeDef(
                            [segLine(74, 114, 87, 114), segLine(87, 114, 100, 114), segLine(100, 114, 113, 114), segLine(113, 114, 126, 114)],
                            segCircle(98, 133, 28, 19, 0),
                            { color: C_MAIN }
                        )
                    ]
                },
                caderno: {
                    label: '✏️ CADERNO (REDONDINHO)',
                    strokes: [
                        // Perna esquerda dobra formando a bolinha perfeitamente redonda do "ɑ"
                        strokeDef(
                            [segLine(100, 36, 90.5, 65), segLine(90.5, 65, 81, 94), segLine(81, 94, 71.5, 123), segLine(71.5, 123, 62, 152)],
                            segCircle(95, 120, 30, 32, -90),
                            { color: C_MAIN }
                        ),
                        // Perna direita vira a haste/rabinho direito do "ɑ"
                        strokeDef(
                            [segLine(100, 36, 138, 152)],
                            [segLine(125, 88, 125, 152)],
                            { color: C_NEW }
                        ),
                        // Travessa do A some suavemente durante a transformação
                        strokeDef(
                            [segLine(74, 114, 126, 114)],
                            [segLine(95, 120, 95, 120)],
                            { color: C_FADE, fromOpacity: 1, toOpacity: 0 }
                        )
                    ]
                }
            }
        },
        B: {
            upper: 'B', lower: 'b', group: 'camaleoas', isMirror: true,
            story: 'O "B" perde a barriguinha de cima! Só a barriguinha de baixo fica, sempre apontando para a DIREITA.',
            tip: 'ESPELHADA: BARRIGA PRA DIREITA (b)!',
            exampleWord: 'BOMBEIRO', exampleEmoji: '🚒',
            confusables: ['D', 'P', 'Q', 'H'],
            strokes: [
                strokeDef([segLine(70, 36, 70, 152)], [segLine(72, 36, 72, 152)], { color: C_MAIN }),
                // Barriga de cima some!
                strokeDef(
                    [segLine(70, 36, 98, 36), segArc(98, 63, 28, 27, -90, 90, 2)[0], segArc(98, 63, 28, 27, -90, 90, 2)[1]],
                    [segLine(72, 62, 72, 62), segLine(72, 62, 72, 62), segLine(72, 62, 72, 62)],
                    { color: C_FADE, fromOpacity: 1, toOpacity: 0 }
                ),
                // Barriga de baixo fica firme apontando para a direita
                strokeDef(
                    [segLine(70, 90, 100, 90), ...segArc(100, 121, 32, 31, -90, 90, 2), segLine(100, 152, 70, 152)],
                    [segLine(72, 88, 102, 88), ...segArc(102, 120, 32, 32, -90, 90, 2), segLine(102, 152, 72, 152)],
                    { color: C_MAIN }
                )
            ]
        },
        C: {
            upper: 'C', lower: 'c', group: 'gemeas', isMirror: false,
            story: 'O "C" é da turma das Gêmeas! Ele só toma uma poção de encolher e fica pequenininho.',
            tip: 'GÊMEA: MESMA FORMA, SÓ MENOR!',
            exampleWord: 'COELHO', exampleEmoji: '🐰',
            confusables: ['O', 'E', 'G', 'S'],
            strokes: [
                strokeDef(segArc(106, 94, 48, 58, -45, -315, 4), segArc(104, 120, 30, 32, -45, -315, 4), { color: C_MAIN })
            ]
        },
        D: {
            upper: 'D', lower: 'd', group: 'camaleoas', isMirror: true,
            story: 'A barriga do "D" desce e gira para o lado ESQUERDO, com o pauzinho alto do lado direito!',
            tip: 'ESPELHADA: BARRIGA PRA ESQUERDA (d)!',
            exampleWord: 'DRAGÃO', exampleEmoji: '🐉',
            confusables: ['B', 'P', 'Q', 'A'],
            strokes: [
                // Pauzinho vai para o lado direito
                strokeDef([segLine(70, 36, 70, 152)], [segLine(128, 36, 128, 152)], { color: C_MAIN }),
                // Barriga encolhe para a linha do meio e gira para a esquerda (espelho exato de b)
                strokeDef(
                    [segLine(70, 36, 92, 36), ...segArc(92, 94, 42, 58, -90, 90, 2), segLine(92, 152, 70, 152)],
                    [segLine(128, 88, 98, 88), ...segArc(98, 120, 32, 32, -90, -270, 2), segLine(98, 152, 128, 152)],
                    { color: C_NEW }
                )
            ]
        },
        E: {
            upper: 'E', lower: 'e', group: 'camaleoas', isMirror: false,
            story: 'O "E" vira um caracolzinho! O traço do meio vira a boca, e as costas ficam bem redondinhas.',
            tip: 'ARREDONDA AS COSTAS E FECHA O OLHO!',
            exampleWord: 'ESTRELA', exampleEmoji: '⭐',
            confusables: ['C', 'A', 'O', 'G'],
            strokes: [
                // Corpo retangular do E -> curva redondinha do e
                strokeDef(
                    [segLine(132, 36, 70, 36), segLine(70, 36, 70, 94), segLine(70, 94, 70, 152), segLine(70, 152, 132, 152)],
                    [...segArc(100, 120, 30, 32, 0, -90, 1), ...segArc(100, 120, 30, 32, -90, -180, 1), ...segArc(100, 120, 30, 32, -180, -270, 1), ...segArc(100, 120, 30, 32, -270, -320, 1)],
                    { color: C_MAIN }
                ),
                // Traço do meio sobe um pouquinho para fechar o olhinho
                strokeDef([segLine(70, 94, 120, 94)], [segLine(70, 120, 130, 120)], { color: C_NEW })
            ]
        },
        F: {
            upper: 'F', lower: 'f', group: 'quase', isMirror: false,
            story: 'O "F" vira um cabinho de guarda-chuva! O topo faz uma curva e o bracinho desce para a linha do meio.',
            tip: 'GANHA CURVINHA NO ALTO COMO GUARDA-CHUVA!',
            exampleWord: 'FOGUETE', exampleEmoji: '🚀',
            confusables: ['T', 'L', 'I', 'J'],
            strokes: [
                strokeDef(
                    [segLine(76, 152, 76, 62), segLine(76, 62, 76, 36), segLine(76, 36, 128, 36)],
                    [segLine(96, 152, 96, 64), ...segArc(114, 64, 18, 28, 180, 330, 2)],
                    { color: C_MAIN }
                ),
                strokeDef([segLine(76, 94, 118, 94)], [segLine(74, 88, 120, 88)], { color: C_NEW })
            ]
        },
        G: {
            upper: 'G', lower: 'g', group: 'camaleoas', isMirror: false,
            story: 'O "G" é outro camaleão! No caderno ele faz uma bolinha e desce o rabinho como anzol (g). Nos livros pode parecer dois óculos!',
            tip: 'NO CADERNO TEM ANZOL; NO LIVRO PARECE ÓCULOS!',
            exampleWord: 'GARFO', exampleEmoji: '🍴',
            confusables: ['Q', 'P', 'A', 'O', 'J'],
            variants: {
                caderno: {
                    label: '✏️ CADERNO (ANZOL)',
                    strokes: [
                        // Arco do G fecha virando bolinha
                        strokeDef(
                            segArc(100, 94, 48, 58, -45, -360, 4),
                            segArc(96, 120, 28, 32, 0, -360, 4),
                            { color: C_MAIN }
                        ),
                        // Tracinho interno vira haste com gancho descendo no subsolo!
                        strokeDef(
                            [segLine(104, 96, 148, 96), segLine(148, 96, 148, 130), segLine(148, 130, 148, 130)],
                            [segLine(124, 88, 124, 160), ...segArc(98, 160, 26, 26, 0, 150, 2)],
                            { color: C_NEW }
                        )
                    ]
                },
                livro: {
                    label: '📖 LIVRO (ÓCULOS)',
                    strokes: [
                        // Bolinha de cima
                        strokeDef(
                            segArc(100, 94, 48, 58, -45, -360, 4),
                            segArc(98, 108, 22, 20, 0, -360, 4),
                            { color: C_MAIN }
                        ),
                        // Barrinha vira a bolinha de baixo (óculos!)
                        strokeDef(
                            [segLine(104, 96, 140, 96), segLine(140, 96, 140, 96), segLine(140, 96, 140, 96), segLine(140, 96, 140, 96)],
                            segCircle(98, 166, 26, 19, -90),
                            { color: C_NEW }
                        ),
                        // Pequeno rabinho/antena no topo direito
                        strokeDef(
                            [segLine(134, 52, 134, 52)],
                            [segLine(116, 94, 134, 88)],
                            { color: C_NEW, fromOpacity: 0, toOpacity: 1 }
                        ),
                        // Pescoço curvado conectando a bolinha de cima à de baixo
                        strokeDef(
                            [segLine(80, 120, 80, 120)],
                            [segCurve(80, 120, 66, 134, 68, 144, 78, 150)],
                            { color: C_NEW, fromOpacity: 0, toOpacity: 1 }
                        )
                    ]
                }
            }
        },
        H: {
            upper: 'H', lower: 'h', group: 'quase', isMirror: false,
            story: 'O "H" perde o braço direito lá em cima e vira uma cadeirinha para descansar!',
            tip: 'PARECE UMA CADEIRINHA (h)!',
            exampleWord: 'HIPOPÓTAMO', exampleEmoji: '🦛',
            confusables: ['N', 'B', 'M', 'K'],
            strokes: [
                strokeDef([segLine(68, 36, 68, 152)], [segLine(68, 36, 68, 152)], { color: C_MAIN }),
                // Parte de cima da haste direita some!
                strokeDef([segLine(132, 36, 132, 94)], [segLine(132, 88, 132, 88)], { color: C_FADE, fromOpacity: 1, toOpacity: 0 }),
                // Travessa do meio vira o arco da cadeirinha
                strokeDef(
                    [segLine(68, 94, 100, 94), segLine(100, 94, 132, 94), segLine(132, 94, 132, 152)],
                    [...segArc(100, 118, 32, 30, 180, 360, 2), segLine(132, 118, 132, 152)],
                    { color: C_NEW }
                )
            ]
        },
        I: {
            upper: 'I', lower: 'i', group: 'quase', isMirror: true,
            story: 'O "I" diminui e ganha um chapéuzinho redondo: um pinguinho pulando em cima!',
            tip: 'CUIDADO: "i" TEM PINGO, "l" NÃO TEM!',
            exampleWord: 'ISCA', exampleEmoji: '🎣',
            confusables: ['L', 'J', 'T', 'F'],
            strokes: [
                strokeDef([segLine(100, 36, 100, 152)], [segLine(100, 92, 100, 152)], { color: C_MAIN }),
                dotDef([100, 36, 4, 0], [100, 62, 10, 1], C_NEW)
            ]
        },
        J: {
            upper: 'J', lower: 'j', group: 'quase', isMirror: false,
            story: 'O "J" escorrega abaixo da linha e também ganha um pinguinho divertido no alto!',
            tip: 'DESCE NO SUBSOLO E GANHA PINGO!',
            exampleWord: 'JACARÉ', exampleEmoji: '🐊',
            confusables: ['I', 'G', 'L', 'Y'],
            strokes: [
                strokeDef(
                    [segLine(112, 36, 112, 120), ...segArc(84, 120, 28, 32, 0, 160, 2)],
                    [segLine(112, 92, 112, 156), ...segArc(84, 156, 28, 28, 0, 150, 2)],
                    { color: C_MAIN }
                ),
                dotDef([112, 36, 4, 0], [112, 62, 10, 1], C_NEW)
            ]
        },
        K: {
            upper: 'K', lower: 'k', group: 'gemeas', isMirror: false,
            story: 'O "K" mantém o pauzinho bem alto, mas os dois bracinhos ficam pequenininhos lá embaixo!',
            tip: 'PAUZINHO ALTO, BRACINHOS PEQUENOS!',
            exampleWord: 'KIWI', exampleEmoji: '🥝',
            confusables: ['H', 'X', 'R', 'B'],
            strokes: [
                strokeDef([segLine(72, 36, 72, 152)], [segLine(72, 36, 72, 152)], { color: C_MAIN }),
                strokeDef([segLine(132, 36, 72, 100)], [segLine(120, 88, 72, 124)], { color: C_MAIN }),
                strokeDef([segLine(92, 80, 134, 152)], [segLine(90, 110, 124, 152)], { color: C_MAIN })
            ]
        },
        L: {
            upper: 'L', lower: 'l', group: 'quase', isMirror: true,
            story: 'O "L" perde o pezinho embaixo e vira um palito comprido! Por isso parece um "I" maiúsculo em livros.',
            tip: 'ALERTA: "l" MINÚSCULO É IGUAL UM PAUZINHO!',
            exampleWord: 'LIVRO', exampleEmoji: '📘',
            confusables: ['I', 'T', 'F', 'J'],
            strokes: [
                strokeDef([segLine(100, 36, 100, 152)], [segLine(100, 36, 100, 152)], { color: C_MAIN }),
                strokeDef([segLine(100, 152, 146, 152)], [segLine(100, 152, 100, 152)], { color: C_FADE, fromOpacity: 1, toOpacity: 0 })
            ]
        },
        M: {
            upper: 'M', lower: 'm', group: 'quase', isMirror: false,
            story: 'As pontas afiadas do "M" derretem e viram duas montanhinhas bem fofas e redondinhas!',
            tip: 'DUAS PORTINHAS REDONDAS (m)!',
            exampleWord: 'MINHOCA', exampleEmoji: '🪱',
            confusables: ['N', 'W', 'H', 'U'],
            strokes: [
                strokeDef([segLine(46, 152, 46, 36)], [segLine(46, 152, 46, 88)], { color: C_MAIN }),
                strokeDef(
                    [segLine(46, 36, 73, 76), segLine(73, 76, 100, 116), segLine(100, 116, 127, 76), segLine(127, 76, 154, 36), segLine(154, 36, 154, 152)],
                    [...segArc(73, 112, 27, 24, 180, 360, 2), ...segArc(127, 112, 27, 24, 180, 360, 2), segLine(154, 112, 154, 152)],
                    { color: C_MAIN }
                ),
                strokeDef([segLine(100, 116, 100, 116)], [segLine(100, 112, 100, 152)], { color: C_NEW, fromOpacity: 0, toOpacity: 1 })
            ]
        },
        N: {
            upper: 'N', lower: 'n', group: 'quase', isMirror: false,
            story: 'O "N" arredonda a ponta e vira um túnel ou portinha! Tem só uma montanha (diferente do "m", que tem duas).',
            tip: 'SÓ UMA PORTINHA (n)!',
            exampleWord: 'NINHO', exampleEmoji: '🪺',
            confusables: ['M', 'H', 'U', 'R'],
            strokes: [
                strokeDef([segLine(68, 152, 68, 36)], [segLine(68, 152, 68, 88)], { color: C_MAIN }),
                strokeDef(
                    [segLine(68, 36, 100, 94), segLine(100, 94, 132, 152), segLine(132, 152, 132, 36)],
                    [...segArc(100, 116, 32, 28, 180, 360, 2), segLine(132, 116, 132, 152)],
                    { color: C_MAIN }
                )
            ]
        },
        O: {
            upper: 'O', lower: 'o', group: 'gemeas', isMirror: false,
            story: 'O "O" é gêmeo perfeitinho! Apenas encolhe até virar uma bolinha menor.',
            tip: 'GÊMEA: MESMA BOLINHA, MENOR!',
            exampleWord: 'OVELHA', exampleEmoji: '🐑',
            confusables: ['C', 'Q', 'A', 'D'],
            strokes: [
                strokeDef(segCircle(100, 94, 48, 58, -90), segCircle(100, 120, 30, 32, -90), { color: C_MAIN })
            ]
        },
        P: {
            upper: 'P', lower: 'p', group: 'gemeas', isMirror: true,
            story: 'O "P" continua com a mesma forma, mas escorrega para baixo da linha do caderno!',
            tip: 'ESPELHADA: DESCE A LINHA E BARRIGA PRA DIREITA (p)!',
            exampleWord: 'PORTA', exampleEmoji: '🚪',
            confusables: ['Q', 'B', 'D', 'R'],
            strokes: [
                strokeDef([segLine(70, 36, 70, 152)], [segLine(72, 88, 72, 184)], { color: C_MAIN }),
                strokeDef(
                    [segLine(70, 36, 98, 36), ...segArc(98, 68, 32, 32, -90, 90, 2), segLine(98, 100, 70, 100)],
                    [segLine(72, 88, 102, 88), ...segArc(102, 120, 32, 32, -90, 90, 2), segLine(102, 152, 72, 152)],
                    { color: C_MAIN }
                )
            ]
        },
        Q: {
            upper: 'Q', lower: 'q', group: 'camaleoas', isMirror: true,
            story: 'O "Q" desce o rabinho reto para o subsolo, deixando a barriga para o lado ESQUERDO!',
            tip: 'ESPELHADA: DESCE A LINHA E BARRIGA PRA ESQUERDA (q)!',
            exampleWord: 'QUEIJO', exampleEmoji: '🧀',
            confusables: ['P', 'G', 'D', 'B'],
            strokes: [
                strokeDef(segCircle(100, 94, 48, 56, 0), segCircle(96, 120, 30, 32, 0), { color: C_MAIN }),
                strokeDef([segLine(112, 124, 146, 156)], [segLine(126, 88, 126, 184)], { color: C_NEW })
            ]
        },
        R: {
            upper: 'R', lower: 'r', group: 'camaleoas', isMirror: false,
            story: 'A perninha e a barriga do "R" se soltam e sobra só um galhinho curvado para o lado direito!',
            tip: 'PARECE UM GALHINHO DE ÁRVORE (r)!',
            exampleWord: 'ROBÔ', exampleEmoji: '🤖',
            confusables: ['N', 'T', 'V', 'F'],
            strokes: [
                strokeDef([segLine(74, 36, 74, 152)], [segLine(78, 88, 78, 152)], { color: C_MAIN }),
                strokeDef(
                    [segLine(74, 36, 106, 36), ...segArc(106, 65, 28, 29, -90, 90, 2)],
                    [...segArc(110, 118, 32, 30, 180, 270, 2), segLine(110, 88, 126, 88)],
                    { color: C_NEW }
                ),
                strokeDef([segLine(96, 94, 134, 152)], [segLine(96, 120, 96, 120)], { color: C_FADE, fromOpacity: 1, toOpacity: 0 })
            ]
        },
        S: {
            upper: 'S', lower: 's', group: 'gemeas', isMirror: false,
            story: 'A cobrinha "S" só encolhe e fica filhotinho!',
            tip: 'GÊMEA: COBRINHA MENOR!',
            exampleWord: 'SOL', exampleEmoji: '☀️',
            confusables: ['Z', 'C', 'G', 'X'],
            strokes: [
                strokeDef(
                    [segCurve(130, 52, 114, 24, 62, 32, 66, 64), segCurve(66, 64, 72, 96, 138, 92, 134, 126), segCurve(134, 126, 130, 158, 76, 162, 66, 136)],
                    [segCurve(120, 98, 110, 80, 74, 86, 78, 104), segCurve(78, 104, 82, 122, 124, 120, 122, 138), segCurve(122, 138, 118, 156, 84, 158, 78, 142)],
                    { color: C_MAIN }
                )
            ]
        },
        T: {
            upper: 'T', lower: 't', group: 'quase', isMirror: false,
            story: 'O "T" vira uma cruzinha fofa com o bracinho descendo até a linha do meio!',
            tip: 'BRACINHO NO MEIO (t)!',
            exampleWord: 'TIGRE', exampleEmoji: '🐯',
            confusables: ['F', 'L', 'I', 'J'],
            strokes: [
                strokeDef([segLine(100, 36, 100, 152)], [segLine(100, 52, 100, 152)], { color: C_MAIN }),
                strokeDef([segLine(58, 36, 142, 36)], [segLine(76, 88, 124, 88)], { color: C_NEW })
            ]
        },
        U: {
            upper: 'U', lower: 'u', group: 'gemeas', isMirror: false,
            story: 'O "U" diminui e fica igual um baldinho pequenininho!',
            tip: 'GÊMEA: MESMA FORMA, MENOR!',
            exampleWord: 'URSO', exampleEmoji: '🐻',
            confusables: ['V', 'N', 'W', 'Y'],
            strokes: [
                strokeDef(
                    [segLine(62, 36, 62, 114), ...segArc(100, 114, 38, 38, 180, 0, 2), segLine(138, 114, 138, 36)],
                    [segLine(70, 88, 70, 124), ...segArc(100, 124, 30, 28, 180, 0, 2), segLine(130, 124, 130, 88)],
                    { color: C_MAIN }
                )
            ]
        },
        V: {
            upper: 'V', lower: 'v', group: 'gemeas', isMirror: false,
            story: 'O "V" só fica menorzinho — pontinha embaixo igualzinho!',
            tip: 'GÊMEA: MESMO "V", MENOR!',
            exampleWord: 'VULCÃO', exampleEmoji: '🌋',
            confusables: ['U', 'W', 'Y', 'R'],
            strokes: [
                strokeDef([segLine(58, 36, 100, 152), segLine(100, 152, 142, 36)], [segLine(70, 88, 100, 152), segLine(100, 152, 130, 88)], { color: C_MAIN })
            ]
        },
        W: {
            upper: 'W', lower: 'w', group: 'gemeas', isMirror: false,
            story: 'Dois "V" juntinhos que encolhem juntos!',
            tip: 'GÊMEA: MESMO "W", MENOR!',
            exampleWord: 'KIWI', exampleEmoji: '🥝',
            confusables: ['M', 'V', 'U', 'N'],
            strokes: [
                strokeDef(
                    [segLine(38, 36, 64, 152), segLine(64, 152, 100, 72), segLine(100, 72, 136, 152), segLine(136, 152, 162, 36)],
                    [segLine(46, 88, 68, 152), segLine(68, 152, 100, 104), segLine(100, 104, 132, 152), segLine(132, 152, 154, 88)],
                    { color: C_MAIN }
                )
            ]
        },
        X: {
            upper: 'X', lower: 'x', group: 'gemeas', isMirror: false,
            story: 'O "X" só encolhe e continua sendo um Xis do tesouro!',
            tip: 'GÊMEA: MESMO "X", MENOR!',
            exampleWord: 'XADREZ', exampleEmoji: '♟️',
            confusables: ['K', 'V', 'Z', 'Y'],
            strokes: [
                strokeDef([segLine(58, 36, 142, 152)], [segLine(70, 88, 130, 152)], { color: C_MAIN }),
                strokeDef([segLine(142, 36, 58, 152)], [segLine(130, 88, 70, 152)], { color: C_MAIN })
            ]
        },
        Y: {
            upper: 'Y', lower: 'y', group: 'quase', isMirror: false,
            story: 'O "Y" vira um escorregador que desce lá no subsolo abaixo da linha!',
            tip: 'DESCE A PERNA NO SUBSOLO (y)!',
            exampleWord: 'YOGA', exampleEmoji: '🧘',
            confusables: ['V', 'U', 'G', 'J'],
            strokes: [
                strokeDef([segLine(62, 36, 100, 96)], [segLine(70, 88, 100, 148)], { color: C_MAIN }),
                strokeDef([segLine(138, 36, 100, 96), segLine(100, 96, 100, 152)], [segLine(130, 88, 100, 148), segLine(100, 148, 84, 184)], { color: C_NEW })
            ]
        },
        Z: {
            upper: 'Z', lower: 'z', group: 'gemeas', isMirror: false,
            story: 'O raiozinho do "Z" só fica menorzinho!',
            tip: 'GÊMEA: MESMO "Z", MENOR!',
            exampleWord: 'ZEBRA', exampleEmoji: '🦓',
            confusables: ['S', 'X', 'N', 'R'],
            strokes: [
                strokeDef(
                    [segLine(58, 36, 142, 36), segLine(142, 36, 58, 152), segLine(58, 152, 142, 152)],
                    [segLine(70, 88, 130, 88), segLine(130, 88, 70, 152), segLine(70, 152, 130, 152)],
                    { color: C_MAIN }
                )
            ]
        }
    };

    const ALL_LETTERS = Object.keys(LETTERS_DATA);
    const MIRROR_LETTERS = ['B', 'D', 'P', 'Q', 'I', 'L'];

    // Expõe para validação automática
    window.RAFAEL_MINUSCULAS_DATA = LETTERS_DATA;
    window.RAFAEL_FONT_STYLES = FONT_STYLES;

    // ==========================================
    // 4. ÁUDIO (PT-BR) + SOM LEVE + ESTRELAS + EMBARALHAMENTO
    // ==========================================
    let ptVoice = null;
    let speechToken = 0;
    let audioCtx = null;

    function initSpeech() {
        if (!('speechSynthesis' in window)) return;
        const load = () => {
            const voices = window.speechSynthesis.getVoices();
            ptVoice = voices.find(v => v.lang === 'pt-BR' && (v.name.includes('Google') || v.name.includes('Luciana') || v.name.includes('Francisca') || v.name.includes('Antonio')))
                   || voices.find(v => v.lang === 'pt-BR')
                   || voices.find(v => v.lang.startsWith('pt'));
        };
        load();
        window.speechSynthesis.onvoiceschanged = load;
    }

    function speakText(text, rate, onComplete) {
        speechToken++;
        const token = speechToken;
        if (!('speechSynthesis' in window)) {
            if (onComplete) setTimeout(() => { if (token === speechToken) onComplete(); }, 500);
            return;
        }
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'pt-BR';
        if (ptVoice) utter.voice = ptVoice;
        utter.rate = rate || 0.9;
        utter.pitch = 1.08;
        let done = false;
        const finish = () => {
            if (done) return;
            done = true;
            if (onComplete && token === speechToken) onComplete();
        };
        utter.onend = finish;
        utter.onerror = finish;
        setTimeout(finish, Math.max(1200, text.length * 85 + 600));
        window.speechSynthesis.speak(utter);
    }

    function speakLetter(letter, onComplete) {
        const map = window.RAFAEL_LETTER_SPEECH_MAP || {};
        const spoken = map[letter.toUpperCase()] || letter;
        speakText(spoken, 0.92, onComplete);
    }

    function playTone(type) {
        try {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return;
            if (!audioCtx) audioCtx = new Ctx();
            if (audioCtx.state === 'suspended') audioCtx.resume();
            const now = audioCtx.currentTime;
            const note = (freq, start, dur, peak) => {
                const osc = audioCtx.createOscillator();
                const g = audioCtx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, start);
                g.gain.setValueAtTime(0.0001, start);
                g.gain.exponentialRampToValueAtTime(peak || 0.08, start + 0.015);
                g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
                osc.connect(g);
                g.connect(audioCtx.destination);
                osc.start(start);
                osc.stop(start + dur + 0.02);
            };
            if (type === 'tap') note(523.25, now, 0.08, 0.06);
            else if (type === 'morph') { note(440, now, 0.14, 0.05); note(587.33, now + 0.12, 0.16, 0.05); note(783.99, now + 0.26, 0.22, 0.06); }
            else if (type === 'success') { note(523.25, now, 0.11, 0.08); note(659.25, now + 0.09, 0.11, 0.08); note(783.99, now + 0.18, 0.15, 0.08); note(1046.5, now + 0.29, 0.28, 0.09); }
            else if (type === 'gentle') { note(329.63, now, 0.14, 0.05); note(261.63, now + 0.12, 0.16, 0.05); }
        } catch (e) {}
    }

    function triggerConfetti() {
        const canvas = document.getElementById('confetti-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const pieces = Array.from({ length: 48 }, () => ({
            x: window.innerWidth / 2 + (Math.random() - 0.5) * 260,
            y: window.innerHeight / 2,
            vx: (Math.random() - 0.5) * 12,
            vy: -Math.random() * 12 - 4,
            size: Math.random() * 8 + 5,
            color: ['#8B5CF6', '#38BDF8', '#F59E0B', '#10B981', '#EC4899'][Math.floor(Math.random() * 5)],
            gravity: 0.35
        }));
        let frame = 0;
        function step() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            pieces.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += p.gravity;
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
            });
            frame++;
            if (frame < 55) requestAnimationFrame(step);
            else ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
        step();
    }

    const STATS_KEY = 'rafael_minusculas_stats_v1';
    function loadStats() {
        try {
            const raw = localStorage.getItem(STATS_KEY);
            if (!raw) return { stars: 0 };
            const p = JSON.parse(raw);
            return { stars: typeof p.stars === 'number' ? p.stars : 0 };
        } catch (e) {
            return { stars: 0 };
        }
    }
    function awardStar() {
        const s = loadStats();
        s.stars++;
        try { localStorage.setItem(STATS_KEY, JSON.stringify(s)); } catch (e) {}
        updateStarsUI();
    }
    function updateStarsUI() {
        const el = document.getElementById('header-stars-count');
        if (el) el.textContent = loadStats().stars;
    }

    function shuffleArray(arr) {
        const c = arr.slice();
        for (let i = c.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = c[i]; c[i] = c[j]; c[j] = tmp;
        }
        return c;
    }

    const decks = {};
    function drawFromDeck(key, pool) {
        let st = decks[key];
        if (!st || st.poolSize !== pool.length || st.queue.length === 0) {
            const last = st ? st.last : null;
            let q = shuffleArray(pool.map((_, i) => i));
            if (last !== null && q.length > 1 && pool[q[0]] === last) {
                const sw = 1 + Math.floor(Math.random() * (q.length - 1));
                const tmp = q[0]; q[0] = q[sw]; q[sw] = tmp;
            }
            st = { queue: q, poolSize: pool.length, drawn: 0, last: last };
            decks[key] = st;
        }
        const idx = st.queue.shift();
        st.drawn++;
        st.last = pool[idx];
        return { item: pool[idx], pos: st.drawn, total: st.poolSize };
    }

    function getLettersByGroup(group) {
        if (group === 'todas') return ALL_LETTERS.slice();
        if (group === 'espelhadas') return MIRROR_LETTERS.slice();
        return ALL_LETTERS.filter(l => LETTERS_DATA[l].group === group);
    }

    function escapeHtml(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    // ==========================================
    // 5. ABA 1: MÁQUINA DE TRANSFORMAÇÃO ANIMADA (SVG)
    // ==========================================
    let currentTab = 'maquina';
    let machineGroup = 'todas';
    let currentLetter = 'A';
    let currentVariant = 'livro'; // para A ('livro' | 'caderno') e G ('caderno' | 'livro')
    let morphProgress = 0;        // 0 = maiúscula, 1 = minúscula
    let morphAnimId = null;

    function getCurrentStrokes() {
        const data = LETTERS_DATA[currentLetter];
        if (data.variants) {
            const vKey = data.variants[currentVariant] ? currentVariant : Object.keys(data.variants)[0];
            return data.variants[vKey].strokes;
        }
        return data.strokes;
    }

    function renderMorphSVG(t) {
        const g = document.getElementById('morph-strokes-group');
        if (!g) return;
        const strokes = getCurrentStrokes();
        const eased = Math.max(0, Math.min(1, t));

        g.innerHTML = strokes.map(s => {
            if (s.type === 'dot') {
                const cx = lerp(s.from[0], s.to[0], eased).toFixed(2);
                const cy = lerp(s.from[1], s.to[1], eased).toFixed(2);
                const r = lerp(s.from[2], s.to[2], eased).toFixed(2);
                const op = lerp(s.from[3], s.to[3], eased).toFixed(2);
                return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${s.color}" opacity="${op}" />`;
            }
            const d = segsToPathD(s.from, s.to, eased);
            const op = lerp(s.fromOpacity, s.toOpacity, eased).toFixed(2);
            return `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="${s.width}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}" />`;
        }).join('');

        const slider = document.getElementById('morph-slider');
        if (slider) slider.value = Math.round(eased * 100);

        const stateBadge = document.getElementById('morph-state-badge');
        if (stateBadge) {
            if (eased < 0.15) {
                stateBadge.className = 'bg-indigo-100 text-indigo-800 text-xs font-black px-3 py-1 rounded-full uppercase';
                stateBadge.textContent = `MAIÚSCULA: ${currentLetter}`;
            } else if (eased > 0.85) {
                stateBadge.className = 'bg-amber-200 text-amber-950 text-xs font-black px-3 py-1 rounded-full uppercase';
                stateBadge.textContent = `MINÚSCULA: ${LETTERS_DATA[currentLetter].lower}`;
            } else {
                stateBadge.className = 'bg-purple-100 text-purple-800 text-xs font-black px-3 py-1 rounded-full uppercase';
                stateBadge.textContent = '✨ TRANSFORMANDO...';
            }
        }
    }

    function cancelMorphAnim() {
        if (morphAnimId !== null) {
            cancelAnimationFrame(morphAnimId);
            morphAnimId = null;
        }
    }

    function animateMorphTo(target, durationMs) {
        cancelMorphAnim();
        const startVal = morphProgress;
        if (Math.abs(target - startVal) < 0.01) {
            morphProgress = target;
            renderMorphSVG(target);
            return;
        }
        const startTime = performance.now();
        playTone('morph');

        function tick(now) {
            const raw = Math.min(1, (now - startTime) / durationMs);
            const eased = easeInOutCubic(raw);
            morphProgress = lerp(startVal, target, eased);
            renderMorphSVG(morphProgress);
            if (raw < 1) {
                morphAnimId = requestAnimationFrame(tick);
            } else {
                morphAnimId = null;
                morphProgress = target;
                renderMorphSVG(target);
            }
        }
        morphAnimId = requestAnimationFrame(tick);
    }

    function toggleMorph(slow) {
        const target = morphProgress < 0.5 ? 1 : 0;
        const dur = slow ? 2400 : 950;
        animateMorphTo(target, dur);
        speakLetter(currentLetter);
    }

    function replayMorph(slow) {
        cancelMorphAnim();
        morphProgress = 0;
        renderMorphSVG(0);
        setTimeout(() => animateMorphTo(1, slow ? 2400 : 950), 120);
        speakLetter(currentLetter);
    }

    function onMorphSliderInput(val) {
        cancelMorphAnim();
        morphProgress = Math.max(0, Math.min(1, Number(val) / 100));
        renderMorphSVG(morphProgress);
    }

    function selectMachineGroup(grp) {
        machineGroup = grp;
        ['todas', 'gemeas', 'quase', 'camaleoas', 'espelhadas'].forEach(k => {
            const b = document.getElementById(`grp-btn-${k}`);
            if (!b) return;
            if (k === grp) {
                b.className = 'btn-3d px-3.5 py-2 rounded-2xl font-kid font-bold text-xs sm:text-sm uppercase bg-violet-600 text-white border-2 border-violet-800';
            } else {
                b.className = 'btn-3d px-3.5 py-2 rounded-2xl font-kid font-bold text-xs sm:text-sm uppercase bg-white text-slate-700 border-2 border-slate-200 hover:border-violet-300';
            }
        });
        renderLetterPicker();
    }

    function renderLetterPicker() {
        const list = getLettersByGroup(machineGroup);
        const container = document.getElementById('machine-letter-picker');
        if (!container) return;
        container.innerHTML = list.map(l => {
            const d = LETTERS_DATA[l];
            const active = l === currentLetter;
            const hasVar = !!d.variants;
            const cls = active
                ? 'relative btn-3d bg-violet-600 text-white border-2 border-violet-800 rounded-2xl px-3 py-2 font-kid font-bold text-lg sm:text-xl min-w-[52px]'
                : 'relative btn-3d bg-white hover:bg-violet-50 text-slate-700 border-2 border-slate-200 rounded-2xl px-3 py-2 font-kid font-bold text-lg sm:text-xl min-w-[52px]';
            return `<button onclick="selectMachineLetter('${l}')" class="${cls}">
                ${l}<span class="text-xs opacity-80 ml-0.5">${d.lower}</span>
                ${hasVar ? '<span class="absolute -top-2 -right-1 text-xs" title="Tem 2 formatos!">🎭</span>' : ''}
            </button>`;
        }).join('');
    }

    function selectMachineLetter(letter) {
        if (!LETTERS_DATA[letter]) return;
        cancelMorphAnim();
        currentLetter = letter;
        const d = LETTERS_DATA[letter];
        if (d.variants) {
            currentVariant = Object.keys(d.variants)[0];
        }
        morphProgress = 0;
        renderLetterPicker();
        renderMachineDetails();
        renderMorphSVG(0);
        speakLetter(letter);
        // Pequena pausa e transforma sozinha para encantar
        setTimeout(() => {
            if (currentLetter === letter && currentTab === 'maquina') {
                animateMorphTo(1, 1050);
            }
        }, 380);
    }

    function selectMorphVariant(vKey) {
        const d = LETTERS_DATA[currentLetter];
        if (!d.variants || !d.variants[vKey]) return;
        cancelMorphAnim();
        currentVariant = vKey;
        renderVariantToggle();
        morphProgress = 0;
        renderMorphSVG(0);
        setTimeout(() => animateMorphTo(1, 1100), 120);
    }

    function renderVariantToggle() {
        const wrap = document.getElementById('morph-variant-toggle');
        if (!wrap) return;
        const d = LETTERS_DATA[currentLetter];
        if (!d.variants) {
            wrap.classList.add('hidden');
            wrap.innerHTML = '';
            return;
        }
        wrap.classList.remove('hidden');
        wrap.innerHTML = Object.keys(d.variants).map(k => {
            const active = k === currentVariant;
            return `<button onclick="selectMorphVariant('${k}')" class="px-3.5 py-2 rounded-xl font-kid font-bold text-xs uppercase border-2 transition ${
                active ? 'bg-amber-400 text-indigo-950 border-amber-600 shadow-sm' : 'bg-white/15 text-white border-white/25 hover:bg-white/25'
            }">${escapeHtml(d.variants[k].label)}</button>`;
        }).join('');
    }

    function renderMachineDetails() {
        const d = LETTERS_DATA[currentLetter];
        const titleEl = document.getElementById('machine-detail-title');
        const tipEl = document.getElementById('machine-detail-tip');
        const storyEl = document.getElementById('machine-detail-story');
        const wardrobeEl = document.getElementById('machine-wardrobe-grid');
        const mirrorCard = document.getElementById('machine-mirror-card');
        const exampleEl = document.getElementById('machine-example-box');

        if (titleEl) titleEl.textContent = `${d.upper} ↔ ${d.lower}`;
        if (tipEl) tipEl.textContent = d.tip;
        if (storyEl) storyEl.textContent = d.story;

        renderVariantToggle();

        // Guarda-Roupa das 4 Fontes
        if (wardrobeEl) {
            wardrobeEl.innerHTML = FONT_STYLES.map(f => `
                <button onclick="speakMachineLetter()" class="btn-3d bg-slate-50 hover:bg-violet-50 rounded-2xl border-2 border-slate-200 p-3 flex flex-col items-center justify-between gap-1 text-center">
                    <span class="text-[10px] font-black px-2 py-0.5 rounded-full uppercase ${f.badgeCls}">${f.label}</span>
                    <span class="text-5xl leading-none py-1 text-indigo-800" style="font-family: ${f.family};">${d.lower}</span>
                    <span class="text-[10px] font-bold text-slate-500 leading-tight">${f.note}</span>
                </button>
            `).join('');
        }

        // Card especial do Clube das Espelhadas (b/d/p/q ou I/l)
        if (mirrorCard) {
            if (['B', 'D', 'P', 'Q'].includes(currentLetter)) {
                mirrorCard.classList.remove('hidden');
                mirrorCard.innerHTML = `
                    <span class="text-[10px] font-black uppercase bg-rose-100 text-rose-800 px-2.5 py-0.5 rounded-full inline-block mb-2">🪞 CLUBE DAS ESPELHADAS: b • d • p • q</span>
                    <div class="grid grid-cols-4 gap-2 text-center">
                        ${['b', 'd', 'p', 'q'].map(ch => `
                            <div class="rounded-xl p-2 border-2 ${ch === d.lower ? 'bg-amber-100 border-amber-500 scale-105' : 'bg-white border-slate-200'}">
                                <div class="text-4xl font-bold text-indigo-800" style="font-family: 'Andika', sans-serif;">${ch}</div>
                                <div class="text-[10px] font-black text-slate-500 uppercase">${ch === 'b' ? 'B (→)' : ch === 'd' ? 'D (←)' : ch === 'p' ? 'P (↓→)' : 'Q (↓←)'}</div>
                            </div>
                        `).join('')}
                    </div>
                `;
            } else if (['I', 'L'].includes(currentLetter)) {
                mirrorCard.classList.remove('hidden');
                mirrorCard.innerHTML = `
                    <span class="text-[10px] font-black uppercase bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full inline-block mb-2">👀 OLHO VIVO: "I" MAIÚSCULO vs "l" MINÚSCULO</span>
                    <div class="grid grid-cols-3 gap-2 text-center">
                        <div class="bg-white rounded-xl p-2 border-2 border-slate-200">
                            <div class="text-4xl text-indigo-800" style="font-family: 'Merriweather', serif;">I</div>
                            <div class="text-[10px] font-black text-slate-500 uppercase">I MAIÚSCULO (LIVRO)</div>
                        </div>
                        <div class="bg-white rounded-xl p-2 border-2 border-slate-200">
                            <div class="text-4xl text-purple-700" style="font-family: 'Roboto', sans-serif;">l</div>
                            <div class="text-[10px] font-black text-slate-500 uppercase">l MINÚSCULO (L)</div>
                        </div>
                        <div class="bg-amber-50 rounded-xl p-2 border-2 border-amber-400">
                            <div class="text-4xl text-amber-700" style="font-family: 'Andika', sans-serif;">i</div>
                            <div class="text-[10px] font-black text-amber-800 uppercase">i TEM PINGO!</div>
                        </div>
                    </div>
                `;
            } else {
                mirrorCard.classList.add('hidden');
            }
        }

        // Exemplo em palavra conhecida
        if (exampleEl) {
            exampleEl.innerHTML = `
                <span class="text-4xl">${d.exampleEmoji}</span>
                <div class="flex-1 text-left">
                    <div class="font-kid font-bold text-lg text-slate-800 uppercase">${d.exampleWord}</div>
                    <div class="text-xl font-bold text-violet-700" style="font-family: 'Andika', sans-serif;">${d.exampleWord.toLowerCase()}</div>
                </div>
                <button onclick="speakMachineExample()" class="btn-3d bg-sky-500 hover:bg-sky-400 text-white px-3 py-2 rounded-xl font-kid font-bold text-xs uppercase">
                    <i class="ph-fill ph-speaker-high text-base"></i> OUVIR
                </button>
            `;
        }
    }

    function speakMachineLetter() {
        speakLetter(currentLetter);
    }

    function speakMachineStory() {
        const d = LETTERS_DATA[currentLetter];
        speakText(d.story, 0.9);
    }

    function speakMachineExample() {
        const d = LETTERS_DATA[currentLetter];
        speakText(d.exampleWord.toLowerCase(), 0.85);
    }

    // ==========================================
    // 6. ABA 2: CAÇA AO DISFARCE (VÁRIAS FONTES)
    // ==========================================
    let disfarceState = null;

    function startDisfarceRound() {
        // Prioriza letras mais ricas visualmente (mas inclui todas A-Z)
        const { item: target, pos, total } = drawFromDeck('disfarce', ALL_LETTERS);
        const data = LETTERS_DATA[target];
        const targetCount = 3 + (Math.random() < 0.5 ? 1 : 0); // 3 ou 4 alvos na grade 3x3
        const cells = [];

        const fontsShuffled = shuffleArray(FONT_STYLES);
        for (let i = 0; i < targetCount; i++) {
            const font = fontsShuffled[i % fontsShuffled.length];
            cells.push({
                id: i,
                letter: target,
                display: data.lower,
                font,
                italic: i === 2,
                isTarget: true,
                state: 'idle' // idle | found | wrong
            });
        }

        const distractors = shuffleArray(data.confusables.concat(ALL_LETTERS.filter(l => l !== target && !data.confusables.includes(l))));
        let dIdx = 0;
        while (cells.length < 9) {
            const dl = distractors[dIdx % distractors.length];
            dIdx++;
            if (dl === target) continue;
            const font = FONT_STYLES[Math.floor(Math.random() * FONT_STYLES.length)];
            cells.push({
                id: cells.length,
                letter: dl,
                display: LETTERS_DATA[dl].lower,
                font,
                italic: Math.random() < 0.25,
                isTarget: false,
                state: 'idle'
            });
        }

        disfarceState = {
            target,
            targetCount,
            foundCount: 0,
            pos,
            total,
            cells: shuffleArray(cells),
            done: false,
            feedbackHTML: '',
            feedbackType: ''
        };
        renderDisfarceStage();
        speakText(`Ache todas as letras ${target.toLowerCase()} disfarçadas!`, 0.9);
    }

    function renderDisfarceStage() {
        const s = disfarceState;
        if (!s) return;
        const counter = document.getElementById('disfarce-deck-counter');
        if (counter) counter.textContent = `LETRA ${s.pos} DE ${s.total}`;

        const stage = document.getElementById('disfarce-stage');
        if (!stage) return;

        stage.innerHTML = `
            <div class="flex flex-col items-center text-center space-y-5">
                <div class="flex flex-wrap items-center justify-center gap-4">
                    <div class="w-24 h-24 rounded-3xl bg-violet-600 text-white font-kid font-bold text-6xl flex items-center justify-center shadow-lg border-4 border-violet-300">
                        ${s.target}
                    </div>
                    <div class="text-left space-y-1.5">
                        <span class="bg-amber-200 text-amber-950 font-kid font-black text-xs px-3 py-1 rounded-full uppercase">
                            ACHOU ${s.foundCount} DE ${s.targetCount}
                        </span>
                        <h3 class="font-kid font-bold text-xl sm:text-2xl text-slate-800 uppercase">
                            ACHE TODOS OS "${s.target}" DISFARÇADOS!
                        </h3>
                        <button onclick="speakDisfarcePrompt()" class="btn-3d bg-blue-600 hover:bg-blue-500 text-white font-kid font-bold px-4 py-1.5 rounded-xl text-xs uppercase inline-flex items-center gap-1.5">
                            <i class="ph-fill ph-speaker-high text-base"></i> OUVIR
                        </button>
                    </div>
                </div>

                <div class="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-md">
                    ${s.cells.map((c, idx) => {
                        let cls = 'btn-3d bg-white hover:bg-violet-50 border-4 border-slate-200 h-24 sm:h-28 rounded-3xl flex flex-col items-center justify-center gap-1';
                        if (c.state === 'found') cls = 'btn-3d bg-emerald-50 border-4 border-emerald-500 h-24 sm:h-28 rounded-3xl flex flex-col items-center justify-center gap-1 animate-pop';
                        else if (c.state === 'wrong') cls = 'btn-3d bg-amber-50 border-4 border-amber-300 h-24 sm:h-28 rounded-3xl flex flex-col items-center justify-center gap-1 opacity-75 gentle-shake';

                        const styleStr = `font-family: ${c.font.family}; font-style: ${c.italic ? 'italic' : 'normal'};`;
                        return `
                            <button onclick="tapDisfarceCell(${idx})" class="${cls}">
                                <span class="text-5xl sm:text-6xl leading-none ${c.state === 'found' ? 'text-emerald-700' : c.state === 'wrong' ? 'text-amber-700' : 'text-indigo-800'}" style="${styleStr}">${c.display}</span>
                                ${c.state === 'found' ? `<span class="text-[10px] font-black px-2 py-0.5 rounded-full uppercase ${c.font.badgeCls}">${c.font.label}</span>` : ''}
                                ${c.state === 'wrong' ? `<span class="text-[10px] font-black px-2 py-0.5 rounded-full uppercase bg-amber-200 text-amber-900">ERA "${c.letter}"</span>` : ''}
                            </button>
                        `;
                    }).join('')}
                </div>

                ${s.feedbackHTML ? `
                    <div class="w-full max-w-xl p-3.5 rounded-2xl font-kid font-bold text-sm sm:text-base uppercase ${
                        s.feedbackType === 'success' ? 'bg-emerald-100 text-emerald-900 border-2 border-emerald-400 animate-pop' : 'bg-amber-100 text-amber-900 border-2 border-amber-300'
                    }">${s.feedbackHTML}</div>
                ` : ''}

                ${s.done ? `
                    <div class="flex flex-wrap items-center justify-center gap-3">
                        <button onclick="openLetterInMachine('${s.target}')" class="btn-3d bg-violet-100 hover:bg-violet-200 text-violet-800 font-kid font-bold px-4 py-3 rounded-2xl text-xs sm:text-sm uppercase">
                            🪄 VER "${s.target}" NA MÁQUINA
                        </button>
                        <button onclick="startDisfarceRound()" class="btn-3d btn-3d-emerald bg-emerald-600 hover:bg-emerald-500 text-white font-kid font-bold px-6 py-3 rounded-2xl text-sm uppercase">
                            PRÓXIMA LETRA →
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    }

    function speakDisfarcePrompt() {
        if (!disfarceState) return;
        speakLetter(disfarceState.target);
    }

    function tapDisfarceCell(idx) {
        const s = disfarceState;
        if (!s || s.done) return;
        const cell = s.cells[idx];
        if (!cell || cell.state !== 'idle') return;

        if (cell.isTarget) {
            cell.state = 'found';
            s.foundCount++;
            if (s.foundCount >= s.targetCount) {
                s.done = true;
                s.feedbackType = 'success';
                s.feedbackHTML = `🎉 ACHOU TODOS OS "${s.target}" EM FONTES DIFERENTES!`;
                awardStar();
                playTone('success');
                triggerConfetti();
                speakText(`Muito bem! Você achou todos os ${s.target.toLowerCase()} disfarçados!`);
            } else {
                playTone('tap');
                s.feedbackType = 'success';
                s.feedbackHTML = `ISSO! ACHOU ${s.foundCount} DE ${s.targetCount}!`;
                speakLetter(s.target);
            }
        } else {
            cell.state = 'wrong';
            playTone('gentle');
            s.feedbackType = 'warn';
            s.feedbackHTML = `ESSA AÍ É A LETRA "${cell.letter}" (${cell.display}). CONTINUE PROCURANDO "${s.target}"!`;
            speakLetter(cell.letter);
        }
        renderDisfarceStage();
    }

    // ==========================================
    // 7. ABA 3: PAR PERFEITO (A <-> a)
    // ==========================================
    let parGroup = 'todas';
    let parDirection = 'lowerToUpper'; // 'lowerToUpper' | 'upperToLower'
    let parState = null;

    function selectParGroup(grp) {
        parGroup = grp;
        ['todas', 'gemeas', 'quase', 'camaleoas', 'espelhadas'].forEach(k => {
            const b = document.getElementById(`par-grp-${k}`);
            if (!b) return;
            b.className = k === grp
                ? 'px-3 py-1.5 rounded-xl font-kid font-bold text-xs uppercase bg-sky-600 text-white border-2 border-sky-800'
                : 'px-3 py-1.5 rounded-xl font-kid font-bold text-xs uppercase bg-white text-slate-600 border-2 border-slate-200 hover:border-sky-300';
        });
        startParRound();
    }

    function selectParDirection(dir) {
        parDirection = dir;
        ['lowerToUpper', 'upperToLower'].forEach(k => {
            const b = document.getElementById(`par-dir-${k}`);
            if (!b) return;
            b.className = k === dir
                ? 'px-3 py-1.5 rounded-xl font-kid font-bold text-xs uppercase bg-amber-400 text-indigo-950 border-2 border-amber-600'
                : 'px-3 py-1.5 rounded-xl font-kid font-bold text-xs uppercase bg-white text-slate-600 border-2 border-slate-200';
        });
        startParRound();
    }

    function startParRound() {
        const pool = getLettersByGroup(parGroup);
        const { item: target, pos, total } = drawFromDeck(`par:${parGroup}`, pool);
        const data = LETTERS_DATA[target];
        const font = FONT_STYLES[Math.floor(Math.random() * FONT_STYLES.length)];

        const opts = [target];
        const cand = shuffleArray(data.confusables.concat(ALL_LETTERS.filter(l => l !== target && !data.confusables.includes(l))));
        for (let i = 0; i < cand.length && opts.length < 4; i++) {
            if (!opts.includes(cand[i])) opts.push(cand[i]);
        }

        parState = {
            target,
            font,
            pos,
            total,
            options: shuffleArray(opts),
            wrongPicked: [],
            solved: false,
            feedbackHTML: '',
            feedbackType: ''
        };
        renderParStage();
    }

    function renderParStage() {
        const s = parState;
        if (!s) return;
        const data = LETTERS_DATA[s.target];
        const counter = document.getElementById('par-deck-counter');
        if (counter) counter.textContent = `SORTEIO ${s.pos} DE ${s.total}`;

        const stage = document.getElementById('par-stage');
        if (!stage) return;

        const promptIsLower = parDirection === 'lowerToUpper';
        const promptChar = promptIsLower ? data.lower : data.upper;
        const promptStyle = promptIsLower ? `font-family: ${s.font.family};` : '';

        stage.innerHTML = `
            <div class="flex flex-col items-center text-center space-y-6">
                <div class="flex flex-col items-center gap-2">
                    <span class="text-xs font-black uppercase px-3 py-1 rounded-full ${promptIsLower ? s.font.badgeCls : 'bg-indigo-100 text-indigo-800'}">
                        ${promptIsLower ? `MINÚSCULA (${s.font.label})` : 'MAIÚSCULA'}
                    </span>
                    <button onclick="speakParPrompt()" class="btn-3d w-32 h-32 rounded-3xl bg-gradient-to-br from-sky-50 to-indigo-50 border-4 border-sky-400 shadow-lg flex items-center justify-center text-7xl text-indigo-900 font-bold" style="${promptStyle}">
                        ${promptChar}
                    </button>
                    <p class="font-kid font-bold text-slate-600 text-base sm:text-lg uppercase">
                        ${promptIsLower ? 'QUAL É A MAIÚSCULA DESTA LETRA?' : 'QUAL É A MINÚSCULA DESTA LETRA?'}
                    </p>
                </div>

                <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-xl">
                    ${s.options.map(opt => {
                        const isTarget = opt === s.target;
                        const isWrong = s.wrongPicked.includes(opt);
                        const ch = promptIsLower ? opt : LETTERS_DATA[opt].lower;
                        const st = promptIsLower ? '' : `font-family: ${s.font.family};`;
                        let cls = 'btn-3d bg-white hover:bg-sky-50 border-4 border-slate-200 hover:border-sky-400 py-5 rounded-3xl text-5xl sm:text-6xl font-bold text-slate-800';
                        if (s.solved && isTarget) cls = 'btn-3d bg-emerald-500 text-white border-4 border-emerald-700 py-5 rounded-3xl text-5xl sm:text-6xl font-bold scale-105';
                        else if (isWrong) cls = 'btn-3d bg-amber-50 text-amber-700 border-4 border-amber-300 py-5 rounded-3xl text-5xl sm:text-6xl font-bold opacity-65';
                        return `<button onclick="answerPar('${opt}')" class="${cls}" style="${st}">${ch}</button>`;
                    }).join('')}
                </div>

                ${s.feedbackHTML ? `
                    <div class="w-full max-w-xl p-3.5 rounded-2xl font-kid font-bold text-sm sm:text-base uppercase ${
                        s.feedbackType === 'success' ? 'bg-emerald-100 text-emerald-900 border-2 border-emerald-400 animate-pop' : 'bg-amber-100 text-amber-900 border-2 border-amber-300 gentle-shake'
                    }">${s.feedbackHTML}</div>
                ` : ''}

                <div class="flex flex-wrap items-center justify-center gap-3">
                    <button onclick="openLetterInMachine('${s.target}')" class="btn-3d bg-violet-100 hover:bg-violet-200 text-violet-800 font-kid font-bold px-4 py-2.5 rounded-2xl text-xs sm:text-sm uppercase">
                        🪄 VER "${s.target}" NA MÁQUINA
                    </button>
                    ${s.solved ? `
                        <button onclick="startParRound()" class="btn-3d btn-3d-emerald bg-emerald-600 hover:bg-emerald-500 text-white font-kid font-bold px-6 py-2.5 rounded-2xl text-sm uppercase">
                            PRÓXIMA →
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
    }

    function speakParPrompt() {
        if (!parState) return;
        speakLetter(parState.target);
    }

    function answerPar(opt) {
        const s = parState;
        if (!s) return;
        if (opt === s.target) {
            if (!s.solved) {
                s.solved = true;
                awardStar();
                playTone('success');
                triggerConfetti();
            }
            s.feedbackType = 'success';
            s.feedbackHTML = `🎉 PAR PERFEITO! ${s.target} ↔ ${LETTERS_DATA[s.target].lower}!`;
            speakLetter(s.target);
        } else {
            if (!s.wrongPicked.includes(opt)) s.wrongPicked.push(opt);
            playTone('gentle');
            s.feedbackType = 'warn';
            s.feedbackHTML = `ESSA É "${opt}" (${LETTERS_DATA[opt].lower}). ${LETTERS_DATA[s.target].tip}`;
            speakLetter(opt);
        }
        renderParStage();
    }

    function openLetterInMachine(letter) {
        switchTab('maquina');
        selectMachineGroup('todas');
        selectMachineLetter(letter);
    }

    // ==========================================
    // 8. ABA 4: PALAVRAS DO RAFAEL EM MINÚSCULAS
    // ==========================================
    let palavrasSubMode = 'transformar'; // 'transformar' | 'leitura'
    let palavrasFontMode = 'escolar';    // 'escolar' | 'livro' | 'misturado'
    let transformState = null;
    let leituraMinState = null;

    function getWordsPool() {
        return (window.RAFAEL_WORDS && window.RAFAEL_WORDS.length > 0)
            ? window.RAFAEL_WORDS
            : [{ word: 'COELHO', emoji: '🐰', category: 'h', readingGroup: 'lh' }];
    }

    function selectPalavrasSubMode(mode) {
        palavrasSubMode = mode;
        ['transformar', 'leitura'].forEach(m => {
            const b = document.getElementById(`pal-mode-${m}`);
            if (!b) return;
            b.className = m === mode
                ? 'btn-3d px-4 py-2.5 rounded-2xl font-kid font-bold text-sm uppercase bg-indigo-600 text-white border-2 border-indigo-800'
                : 'btn-3d px-4 py-2.5 rounded-2xl font-kid font-bold text-sm uppercase bg-white text-slate-700 border-2 border-slate-200 hover:border-indigo-300';
        });
        if (mode === 'transformar') {
            if (!transformState) nextTransformWord();
            else renderTransformStage();
        } else {
            if (!leituraMinState) nextLeituraMinWord();
            else renderLeituraMinStage();
        }
    }

    function selectPalavrasFont(fontId) {
        palavrasFontMode = fontId;
        ['escolar', 'livro', 'misturado'].forEach(f => {
            const b = document.getElementById(`pal-font-${f}`);
            if (!b) return;
            b.className = f === fontId
                ? 'px-3 py-1.5 rounded-xl font-kid font-bold text-xs uppercase bg-amber-400 text-indigo-950 border-2 border-amber-600'
                : 'px-3 py-1.5 rounded-xl font-kid font-bold text-xs uppercase bg-white text-slate-600 border-2 border-slate-200';
        });
        if (palavrasSubMode === 'transformar') renderTransformStage();
        else renderLeituraMinStage();
    }

    function resolveWordFont() {
        if (palavrasFontMode === 'livro') return FONT_STYLES[1]; // Merriweather
        if (palavrasFontMode === 'misturado') return FONT_STYLES[Math.floor(Math.random() * FONT_STYLES.length)];
        return FONT_STYLES[0]; // Andika (escolar)
    }

    function nextTransformWord() {
        const pool = getWordsPool();
        const { item, pos, total } = drawFromDeck('transformar', pool);
        transformState = {
            item,
            pos,
            total,
            font: resolveWordFont(),
            isLower: item.word.split('').map(() => false),
            animating: false
        };
        renderTransformStage();
        speakText(item.word.toLowerCase(), 0.85);
    }

    function renderTransformStage() {
        const s = transformState;
        if (!s) return;
        const counter = document.getElementById('pal-deck-counter');
        if (counter) counter.textContent = `PALAVRA ${s.pos} DE ${s.total}`;

        const fontObj = palavrasFontMode === 'livro' ? FONT_STYLES[1] : (palavrasFontMode === 'escolar' ? FONT_STYLES[0] : s.font);
        const allLower = s.isLower.every(Boolean);
        const stage = document.getElementById('palavras-stage');
        if (!stage) return;

        stage.innerHTML = `
            <div class="flex flex-col items-center text-center space-y-6">
                <div class="flex items-center gap-4">
                    <div class="text-7xl animate-float">${s.item.emoji}</div>
                    <div class="text-left space-y-1">
                        <span class="text-xs font-black uppercase px-2.5 py-0.5 rounded-full ${fontObj.badgeCls}">${fontObj.label}</span>
                        <p class="font-kid font-bold text-slate-600 text-sm sm:text-base uppercase">
                            TOQUE EM CADA LETRA PARA VIRAR!
                        </p>
                    </div>
                </div>

                <div class="flex flex-wrap items-center justify-center gap-2 sm:gap-3 py-2">
                    ${s.item.word.split('').map((ch, idx) => {
                        const lower = s.isLower[idx];
                        const shown = lower ? ch.toLowerCase() : ch.toUpperCase();
                        const st = lower ? `font-family: ${fontObj.family};` : '';
                        const cls = lower
                            ? 'animate-pop btn-3d w-14 h-18 sm:w-16 sm:h-20 rounded-2xl bg-amber-50 border-4 border-amber-400 text-violet-800 text-4xl sm:text-5xl font-bold flex items-center justify-center'
                            : 'btn-3d w-14 h-18 sm:w-16 sm:h-20 rounded-2xl bg-white border-4 border-indigo-200 text-indigo-900 font-kid text-4xl sm:text-5xl font-bold flex items-center justify-center';
                        return `<button onclick="flipWordLetter(${idx})" class="${cls}" style="${st}">${shown}</button>`;
                    }).join('')}
                </div>

                <div class="flex flex-wrap items-center justify-center gap-3">
                    <button onclick="animateFlipWholeWord()" class="btn-3d btn-3d-amber bg-amber-400 hover:bg-amber-300 text-indigo-950 font-kid font-bold px-6 py-3.5 rounded-2xl text-sm sm:text-base uppercase">
                        ${allLower ? '🔠 VOLTAR PRA MAIÚSCULA' : '✨ TRANSFORMAR PALAVRA!'}
                    </button>
                    <button onclick="speakTransformWord()" class="btn-3d bg-blue-600 hover:bg-blue-500 text-white font-kid font-bold px-5 py-3.5 rounded-2xl text-sm uppercase inline-flex items-center gap-1.5">
                        <i class="ph-fill ph-speaker-high text-lg"></i> OUVIR
                    </button>
                    <button onclick="nextTransformWord()" class="btn-3d btn-3d-emerald bg-emerald-600 hover:bg-emerald-500 text-white font-kid font-bold px-5 py-3.5 rounded-2xl text-sm uppercase">
                        OUTRA PALAVRA →
                    </button>
                </div>
            </div>
        `;
    }

    function flipWordLetter(idx) {
        const s = transformState;
        if (!s || s.animating) return;
        s.isLower[idx] = !s.isLower[idx];
        playTone('tap');
        speakLetter(s.item.word[idx]);
        renderTransformStage();
    }

    function animateFlipWholeWord() {
        const s = transformState;
        if (!s || s.animating) return;
        const targetVal = !s.isLower.every(Boolean);
        s.animating = true;
        const len = s.isLower.length;
        for (let i = 0; i < len; i++) {
            setTimeout(() => {
                if (transformState !== s) return;
                s.isLower[i] = targetVal;
                playTone('tap');
                renderTransformStage();
                if (i === len - 1) {
                    s.animating = false;
                    if (targetVal) {
                        playTone('success');
                        speakText(s.item.word.toLowerCase(), 0.85);
                    }
                }
            }, i * 170);
        }
    }

    function speakTransformWord() {
        if (!transformState) return;
        speakText(transformState.item.word.toLowerCase(), 0.85);
    }

    // Sub-modo 2: Leitura de Livro (palavra em minúscula -> escolher desenho)
    function pickChoices(targetItem) {
        const all = getWordsPool();
        const usedEmojis = new Set([targetItem.emoji]);
        const chosen = [targetItem];
        const sameGrp = shuffleArray(all.filter(w => w.word !== targetItem.word && w.readingGroup === targetItem.readingGroup));
        const sameFirst = shuffleArray(all.filter(w => w.word !== targetItem.word && w.word[0] === targetItem.word[0]));
        const rest = shuffleArray(all.filter(w => w.word !== targetItem.word));
        const cands = sameGrp.concat(sameFirst, rest);
        for (let i = 0; i < cands.length && chosen.length < 4; i++) {
            if (!usedEmojis.has(cands[i].emoji)) {
                usedEmojis.add(cands[i].emoji);
                chosen.push(cands[i]);
            }
        }
        return shuffleArray(chosen);
    }

    function nextLeituraMinWord() {
        const pool = getWordsPool();
        const { item, pos, total } = drawFromDeck('leituraMin', pool);
        leituraMinState = {
            item,
            pos,
            total,
            font: resolveWordFont(),
            choices: pickChoices(item),
            peekUpper: false,
            wrongWords: [],
            solved: false,
            feedbackHTML: '',
            feedbackType: ''
        };
        renderLeituraMinStage();
    }

    function renderLeituraMinStage() {
        const s = leituraMinState;
        if (!s) return;
        const counter = document.getElementById('pal-deck-counter');
        if (counter) counter.textContent = `LEITURA ${s.pos} DE ${s.total}`;

        const fontObj = palavrasFontMode === 'livro' ? FONT_STYLES[1] : (palavrasFontMode === 'escolar' ? FONT_STYLES[0] : s.font);
        const shown = s.peekUpper ? s.item.word.toUpperCase() : s.item.word.toLowerCase();
        const st = s.peekUpper ? '' : `font-family: ${fontObj.family};`;
        const stage = document.getElementById('palavras-stage');
        if (!stage) return;

        stage.innerHTML = `
            <div class="flex flex-col items-center text-center space-y-6">
                <div class="flex flex-wrap items-center justify-center gap-2">
                    <span class="bg-pink-100 text-pink-800 text-xs font-black px-3 py-1 rounded-full uppercase">👀 LEIA COMO NUM LIVRO E ACHE O DESENHO!</span>
                    <span class="text-xs font-black px-2.5 py-0.5 rounded-full uppercase ${fontObj.badgeCls}">${fontObj.label}</span>
                </div>

                <div class="bg-white px-8 py-5 rounded-3xl border-4 border-violet-200 shadow-md text-5xl sm:text-6xl font-bold text-slate-800 tracking-wide" style="${st}">
                    ${shown}
                </div>

                <div class="flex flex-wrap items-center justify-center gap-2">
                    <button onclick="togglePeekUpper()" class="btn-3d bg-amber-100 hover:bg-amber-200 text-amber-900 font-kid font-bold px-4 py-2 rounded-xl text-xs uppercase">
                        ${s.peekUpper ? '🔡 VOLTAR PRA MINÚSCULA' : '🔠 ESPIAR EM MAIÚSCULA'}
                    </button>
                    <button onclick="speakLeituraMinHelp()" class="btn-3d bg-slate-200 hover:bg-slate-300 text-slate-700 font-kid font-bold px-4 py-2 rounded-xl text-xs uppercase inline-flex items-center gap-1.5">
                        <i class="ph-fill ph-speaker-high text-base"></i> OUVIR AJUDA
                    </button>
                </div>

                <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-2xl">
                    ${s.choices.map(ch => {
                        const isTarget = ch.word === s.item.word;
                        const isWrong = s.wrongWords.includes(ch.word);
                        let cls = 'btn-3d bg-white hover:bg-violet-50 border-4 border-slate-200 hover:border-violet-400 py-6 px-3 rounded-3xl flex flex-col items-center justify-center gap-2';
                        if (s.solved && isTarget) cls = 'btn-3d bg-emerald-50 border-4 border-emerald-500 py-6 px-3 rounded-3xl flex flex-col items-center justify-center gap-2 scale-105';
                        else if (isWrong) cls = 'btn-3d bg-amber-50 border-4 border-amber-300 py-6 px-3 rounded-3xl flex flex-col items-center justify-center gap-2 opacity-75';
                        return `
                            <button onclick="answerLeituraMin('${ch.word.replace(/'/g, "\\'")}')" class="${cls}">
                                <span class="text-6xl sm:text-7xl">${ch.emoji}</span>
                                ${(s.solved || isWrong) ? `<span class="text-sm font-bold ${isTarget && s.solved ? 'text-emerald-700' : 'text-amber-800'}" style="font-family: ${fontObj.family};">${ch.word.toLowerCase()}</span>` : ''}
                            </button>
                        `;
                    }).join('')}
                </div>

                ${s.feedbackHTML ? `
                    <div class="w-full max-w-xl p-3.5 rounded-2xl font-kid font-bold text-sm sm:text-base uppercase ${
                        s.feedbackType === 'success' ? 'bg-emerald-100 text-emerald-900 border-2 border-emerald-400 animate-pop' : 'bg-amber-100 text-amber-900 border-2 border-amber-300 gentle-shake'
                    }">${s.feedbackHTML}</div>
                ` : ''}

                ${s.solved ? `
                    <button onclick="nextLeituraMinWord()" class="btn-3d btn-3d-emerald bg-emerald-600 hover:bg-emerald-500 text-white font-kid font-bold px-6 py-3 rounded-2xl text-sm uppercase">
                        PRÓXIMA LEITURA →
                    </button>
                ` : ''}
            </div>
        `;
    }

    function togglePeekUpper() {
        if (!leituraMinState) return;
        leituraMinState.peekUpper = !leituraMinState.peekUpper;
        playTone('tap');
        renderLeituraMinStage();
    }

    function speakLeituraMinHelp() {
        if (!leituraMinState) return;
        speakText(leituraMinState.item.word.toLowerCase(), 0.85);
    }

    function answerLeituraMin(chosenWord) {
        const s = leituraMinState;
        if (!s) return;
        if (chosenWord === s.item.word) {
            if (!s.solved) {
                s.solved = true;
                awardStar();
                playTone('success');
                triggerConfetti();
            }
            s.feedbackType = 'success';
            s.feedbackHTML = `🎉 VOCÊ LEU "${s.item.word.toLowerCase()}" (${s.item.word})!`;
            speakText(s.item.word.toLowerCase(), 0.85);
        } else {
            if (!s.wrongWords.includes(chosenWord)) s.wrongWords.push(chosenWord);
            playTone('gentle');
            s.feedbackType = 'warn';
            s.feedbackHTML = `ESSE É "${chosenWord.toLowerCase()}". PROCURE "${s.item.word.toLowerCase()}"!`;
        }
        renderLeituraMinStage();
    }

    function nextPalavrasItem() {
        if (palavrasSubMode === 'transformar') nextTransformWord();
        else nextLeituraMinWord();
    }

    // ==========================================
    // 9. NAVEGAÇÃO ENTRE ABAS & INICIALIZAÇÃO
    // ==========================================
    function switchTab(tabId) {
        currentTab = tabId;
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        ['maquina', 'disfarce', 'par', 'palavras'].forEach(t => {
            const sec = document.getElementById(`section-${t}`);
            const btn = document.getElementById(`tab-${t}`);
            if (sec) {
                if (t === tabId) sec.classList.remove('hidden');
                else sec.classList.add('hidden');
            }
            if (btn) {
                btn.className = t === tabId
                    ? 'nav-tab flex-shrink-0 px-4 py-2.5 rounded-xl font-kid font-bold text-sm sm:text-base uppercase flex items-center gap-2 transition-all bg-white text-indigo-900 shadow-md scale-[1.02]'
                    : 'nav-tab flex-shrink-0 px-4 py-2.5 rounded-xl font-kid font-bold text-sm sm:text-base uppercase flex items-center gap-2 transition-all text-white hover:bg-white/15';
            }
        });

        if (tabId === 'disfarce' && !disfarceState) startDisfarceRound();
        if (tabId === 'par' && !parState) startParRound();
        if (tabId === 'palavras') selectPalavrasSubMode(palavrasSubMode);
    }

    function initApp() {
        initSpeech();
        updateStarsUI();
        selectMachineGroup('todas');
        renderMachineDetails();
        renderMorphSVG(0);
    }

    // Expõe funções globais
    window.switchTab = switchTab;
    window.selectMachineGroup = selectMachineGroup;
    window.selectMachineLetter = selectMachineLetter;
    window.selectMorphVariant = selectMorphVariant;
    window.toggleMorph = toggleMorph;
    window.replayMorph = replayMorph;
    window.onMorphSliderInput = onMorphSliderInput;
    window.speakMachineLetter = speakMachineLetter;
    window.speakMachineStory = speakMachineStory;
    window.speakMachineExample = speakMachineExample;

    window.startDisfarceRound = startDisfarceRound;
    window.speakDisfarcePrompt = speakDisfarcePrompt;
    window.tapDisfarceCell = tapDisfarceCell;

    window.selectParGroup = selectParGroup;
    window.selectParDirection = selectParDirection;
    window.startParRound = startParRound;
    window.speakParPrompt = speakParPrompt;
    window.answerPar = answerPar;
    window.openLetterInMachine = openLetterInMachine;

    window.selectPalavrasSubMode = selectPalavrasSubMode;
    window.selectPalavrasFont = selectPalavrasFont;
    window.nextPalavrasItem = nextPalavrasItem;
    window.nextTransformWord = nextTransformWord;
    window.flipWordLetter = flipWordLetter;
    window.animateFlipWholeWord = animateFlipWholeWord;
    window.speakTransformWord = speakTransformWord;
    window.nextLeituraMinWord = nextLeituraMinWord;
    window.togglePeekUpper = togglePeekUpper;
    window.speakLeituraMinHelp = speakLeituraMinHelp;
    window.answerLeituraMin = answerLeituraMin;

    window.addEventListener('DOMContentLoaded', initApp);
})();
