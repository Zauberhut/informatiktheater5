namespace informatiktheater {

    /** Sizes of the supported LED matrices. */
    export enum MatrixSize {
        //% block="16x16"
        Size16x16,
        //% block="32x8"
        Size32x8,
        //% block="64x8"
        Size64x8,
        //% block="8x8"
        Size8x8,
        //% block="20x20 net"
        //% block.loc.de="Netz 20x20"
        Size20x20
    }

    /** Connectors on the board that a matrix can be attached to. */
    export enum MatrixPin {
        //% block="P2"
        P2 = DigitalPin.P2,
        //% block="P1"
        P1 = DigitalPin.P1,
        //% block="P14"
        P14 = DigitalPin.P14,
        //% block="P13"
        P13 = DigitalPin.P13,
        //% block="P16"
        P16 = DigitalPin.P16
    }

    /** Pre-defined 16x16 pictures. */
    export enum Icon {
        //% block="laughing smiley"
        //% block.loc.de="Smiley lachen"
        LaughingSmiley,
        //% block="smiling smiley"
        //% block.loc.de="Smiley schmunzeln"
        SmilingSmiley,
        //% block="flat smiley"
        //% block.loc.de="Smiley Strich"
        FlatSmiley,
        //% block="worried smiley"
        //% block.loc.de="Smiley betrübt"
        WorriedSmiley,
        //% block="sad smiley"
        //% block.loc.de="Smiley traurig"
        SadSmiley,
        //% block="big heart"
        //% block.loc.de="Herz gross"
        BigHeart,
        //% block="medium heart"
        //% block.loc.de="Herz mittel"
        MediumHeart,
        //% block="small heart"
        //% block.loc.de="Herz klein"
        SmallHeart,
        //% block="skull 1"
        //% block.loc.de="Totenkopf 1"
        Skull1,
        //% block="skull 2"
        //% block.loc.de="Totenkopf 2"
        Skull2,
        //% block="arrow right"
        //% block.loc.de="Pfeil rechts"
        ArrowRight,
        //% block="arrow left"
        //% block.loc.de="Pfeil links"
        ArrowLeft,
        //% block="sun"
        //% block.loc.de="Sonne"
        Sun,
        //% block="cross"
        //% block.loc.de="X"
        Cross,
        //% block="dancer right"
        //% block.loc.de="Tanz rechts"
        DancerRight,
        //% block="dancer center"
        //% block.loc.de="Tanz mitte"
        DancerCenter,
        //% block="dancer left"
        //% block.loc.de="Tanz links"
        DancerLeft,
        //% block="music note"
        //% block.loc.de="Musiknote"
        MusicNote,
        //% block="forbidden"
        //% block.loc.de="Verboten"
        Forbidden
    }

    const ICON_SIZE = 16;
    const GLYPH_HEIGHT = 8;
    const SPACE_WIDTH = 3;
    const LETTER_SPACING = 1;
    const GLYPH_FIRST_BIT = 0x80;
    const ICON_FIRST_BIT = 0x8000;
    const FIRST_PRINTABLE = 32;
    const LAST_PRINTABLE = 126;
    const UNKNOWN_GLYPH = 63; // "?"

    /** Pre-defined 16x16 icons as one number per row (the highest bit is the leftmost pixel). */
    const icons: number[][] = [
        [0, 0, 0, 7224, 7224, 7224, 0, 384, 8580, 12300, 6168, 4080, 2016, 0, 0, 0],
        [0, 0, 0, 7224, 7224, 7224, 0, 384, 384, 0, 6168, 4080, 2016, 0, 0, 0],
        [0, 0, 0, 7224, 7224, 7224, 0, 384, 384, 0, 0, 4080, 4080, 0, 0, 0],
        [0, 0, 0, 7224, 7224, 7224, 0, 384, 384, 0, 0, 2016, 4080, 4104, 0, 0],
        [0, 0, 0, 7224, 7224, 7224, 0, 384, 384, 0, 0, 2016, 4080, 6168, 12300, 0],
        [0, 14364, 31806, 65151, 65535, 65535, 65535, 32766, 16380, 8184, 4080, 2016, 960, 384, 0, 0],
        [0, 0, 0, 6168, 15420, 15996, 16380, 8184, 4080, 2016, 960, 384, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 1056, 3696, 2016, 960, 384, 0, 0, 0, 0, 0, 0],
        [0, 2032, 2056, 4100, 8194, 8194, 8194, 9058, 4964, 2184, 5140, 3048, 1040, 992, 0, 0],
        [0, 256, 1984, 8176, 16376, 8176, 13208, 5008, 4064, 1728, 2976, 1088, 896, 256, 0, 0],
        [0, 0, 0, 16, 24, 28, 32766, 32767, 32766, 32764, 24, 16, 0, 0, 0, 0],
        [0, 0, 0, 2048, 6144, 14336, 32767, 65535, 32767, 16383, 6144, 2048, 0, 0, 0, 0],
        [128, 128, 4228, 2056, 1488, 992, 2032, 30711, 2032, 992, 2512, 4104, 8324, 128, 128, 0],
        [32769, 16386, 8196, 4104, 2064, 1056, 576, 384, 384, 576, 1056, 2064, 4104, 8196, 16386, 32769],
        [1984, 448, 456, 264, 8184, 4480, 4480, 384, 768, 768, 768, 992, 544, 544, 7712, 4144],
        [1984, 896, 256, 256, 8184, 5000, 5000, 896, 256, 896, 896, 4064, 2080, 2080, 2080, 6192],
        [896, 768, 4864, 4352, 8160, 800, 800, 768, 384, 384, 1920, 1152, 1152, 1152, 1216, 3136],
        [0, 0, 0, 512, 768, 640, 576, 576, 576, 512, 512, 7680, 15872, 15872, 7168, 0],
        [4080, 12300, 24582, 20482, 34817, 33793, 33281, 33025, 32897, 32833, 32801, 32785, 16394, 24582, 12300, 4080],
    ];

    /** 6x8 glyphs for the printable ASCII characters, 8 bytes each (the highest bit is the leftmost pixel). */
    const font = hex`
        0000000000000000 1038381010001000 6C6C480000000000 00287C28287C2800
        2038403008701000 64640810204C4C00 2050502054483400 3030200000000000
        1020202020201000 2010101010102000 0028387C38280000 0010107C10100000
        0000000000303020 0000007C00000000 0000000000303000 0004081020400000
        38444C5464443800 1030101010103800 3844041820407C00 3844043804443800
        081828487C080800 7C40407804443800 1820407844443800 7C04081020202000
        3844443844443800 3844443C04083000 0000303000303000 0000303000303020
        0810204020100800 00007C00007C0000 2010080408102000 3844041810001000
        38445C545C403800 384444447C444400 7844447844447800 3844404040443800
        7844444444447800 7C40407840407C00 7C40407840404000 3844405C44443C00
        4444447C44444400 3810101010103800 0404040444443800 4448506050484400
        4040404040407C00 446C544444444400 4464544C44444400 3844444444443800
        7844447840404000 3844444454483400 7844447848444400 3844403804443800
        7C10101010101000 4444444444443800 4444444444281000 4444545454542800
        4444281028444400 4444442810101000 7808102040407800 3820202020203800
        0040201008040000 3808080808083800 1028440000000000 00000000000000FC
        3030100000000000 000038043C443C00 4040784444447800 0000384440443800
        04043C4444443C00 0000384478403800 1820207820202000 00003C44443C0438
        4040704848484800 1000101010101800 0800180808084830 4040485060504800
        1010101010101800 0000685454444400 0000704848484800 0000384444443800
        0000784444447840 00003C4444443C04 0000582420207000 0000384038043800
        0020782020281000 0000484848582800 0000444444281000 00004444547C2800
        0000484830484800 0000484848381060 0000780830407800 1820206020201800
        1010100010101000 3008080C08083000 2850000000000000
    `;

    /** Glyphs for the German umlauts: ä ö ü Ä Ö Ü. */
    const umlautGlyphs: number[][] = [
        [0x28, 0x00, 0x38, 0x04, 0x3c, 0x44, 0x3c, 0x00], // ä
        [0x28, 0x00, 0x38, 0x44, 0x44, 0x44, 0x38, 0x00], // ö
        [0x28, 0x00, 0x44, 0x44, 0x44, 0x4c, 0x34, 0x00], // ü
        [0x28, 0x38, 0x44, 0x44, 0x7c, 0x44, 0x44, 0x00], // Ä
        [0x28, 0x38, 0x44, 0x44, 0x44, 0x44, 0x38, 0x00], // Ö
        [0x28, 0x44, 0x44, 0x44, 0x44, 0x44, 0x38, 0x00]  // Ü
    ];

    /**
     * Creates a LED matrix.
     * @param pin the connector of the matrix, eg: MatrixPin.P2
     * @param size the size of the matrix, eg: MatrixSize.Size16x16
     * @param powerSource where the matrix is powered from, eg: PowerSource.Internal
     */
    //% blockId=informatiktheater_createMatrix
    //% block="matrix at pin %pin|with size %size|power source %powerSource"
    //% block.loc.de="Matrix auf Pin %pin|mit einer Grösse von %size|Spannungsquelle %powerSource"
    //% powerSource.defl=PowerSource.Internal
    //% blockSetVariable=matrix
    //% parts="neopixel"
    //% subcategory="Matrix" group="Setup" weight=110
    //% help=github:informatiktheater/docs/matrix
    export function createMatrix(pin: MatrixPin, size: MatrixSize, powerSource: PowerSource): Matrix {
        let width = 16;
        let height = 16;
        switch (size) {
            case MatrixSize.Size32x8: width = 32; height = 8; break;
            case MatrixSize.Size64x8: width = 64; height = 8; break;
            case MatrixSize.Size8x8: width = 8; height = 8; break;
            case MatrixSize.Size20x20: width = 20; height = 20; break;
        }
        const matrix = new Matrix();
        matrix.strip = createStrip(pin as number as StripPin, width * height, powerSource);
        matrix.width = width;
        matrix.height = height;
        return matrix;
    }

    /** A character with its own width. */
    class Glyph {
        rows: number[];
        width: number;

        constructor(rows: number[], width: number) {
            this.rows = rows;
            this.width = width;
        }
    }

    /**
     * Removes the empty columns of a glyph. Digits all keep the same width.
     */
    function toGlyph(rows: number[], isDigit: boolean): Glyph {
        let used = 0;
        for (let i = 0; i < rows.length; i++) used |= rows[i];
        if (used == 0) return new Glyph(rows, SPACE_WIDTH);

        let left = 0;
        while (!(used & (GLYPH_FIRST_BIT >> left))) left++;
        let right = 7;
        while (!(used & (GLYPH_FIRST_BIT >> right))) right--;
        if (isDigit) {
            left = 1;
            right = 5;
        }

        const shifted: number[] = [];
        for (let i = 0; i < rows.length; i++) shifted.push((rows[i] << left) & 0xff);
        return new Glyph(shifted, right - left + 1);
    }

    /**
     * Finds the glyphs for a text.
     * Characters that are not available are shown as "?".
     * Umlauts are accepted as UTF-8 bytes (0xC3 + byte) as well as single characters.
     */
    function glyphsForText(text: string): Glyph[] {
        const glyphs: Glyph[] = [];
        let i = 0;
        while (i < text.length) {
            let code = text.charCodeAt(i);
            i++;
            if (code == 0xc3 && i < text.length) {
                code = 0xc0 + (text.charCodeAt(i) - 0x80); // UTF-8 two byte form of U+00C0 to U+00FF
                i++;
            }
            const isDigit = code >= 48 && code <= 57;
            glyphs.push(toGlyph(glyphForCode(code), isDigit));
        }
        return glyphs;
    }

    function glyphForCode(code: number): number[] {
        switch (code) {
            case 0xe4: return umlautGlyphs[0];
            case 0xf6: return umlautGlyphs[1];
            case 0xfc: return umlautGlyphs[2];
            case 0xc4: return umlautGlyphs[3];
            case 0xd6: return umlautGlyphs[4];
            case 0xdc: return umlautGlyphs[5];
        }
        if (code < FIRST_PRINTABLE || code > LAST_PRINTABLE) code = UNKNOWN_GLYPH;
        const rows: number[] = [];
        for (let row = 0; row < GLYPH_HEIGHT; row++) {
            rows.push(font.getNumber(NumberFormat.UInt8BE, (code - FIRST_PRINTABLE) * GLYPH_HEIGHT + row));
        }
        return rows;
    }

    /**
     * One row of colors of a pixel picture.
     */
    export class ColorPattern {
        private colorList: number[];

        constructor(colors: number[]) {
            this.colorList = colors.slice(0);
        }

        getColors(): number[] {
            return this.colorList;
        }
    }

    /**
     * A matrix of LEDs. The LEDs are arranged as a strip that is wound through the matrix.
     * The origin (0, 0) is the top left corner, x grows to the right and y grows downwards.
     */
    export class Matrix {
        strip: Strip;
        width: number;
        height: number;

        /**
         * Sends the colors to the LEDs.
         */
        //% blockId=informatiktheater_matrixShow
        //% block="%matrix| show"
        //% block.loc.de="%matrix| anzeigen"
        //% subcategory="Matrix" group="Features"
        //% help=github:informatiktheater/docs/matrix
        show(): void {
            this.strip.show();
        }

        /**
         * Sets the brightness.
         * @param setpoint brightness from 0 (off) to 255 (full), eg: 32
         */
        //% blockId=informatiktheater_matrixSetBrightness
        //% block="%matrix set brightness (0-255) %setpoint"
        //% block.loc.de="%matrix setze Helligkeit auf (0-255) %setpoint"
        //% setpoint.defl=32 setpoint.min=0 setpoint.max=255
        //% subcategory="Matrix" group="Setup" weight=41
        //% help=github:informatiktheater/docs/matrix
        setBrightness(setpoint: number): void {
            this.strip.setBrightness(setpoint);
        }

        /**
         * Turns all LEDs off.
         */
        //% blockId=informatiktheater_matrixClear
        //% block="%matrix| clear"
        //% block.loc.de="%matrix| ausschalten"
        //% weight=25
        //% subcategory="Matrix" group="Features"
        //% help=github:informatiktheater/docs/matrix
        clear(): void {
            this.strip.clear();
            this.strip.show();
        }

        /**
         * Sets the color of one LED. Call `show` to see the change.
         * LEDs outside of the matrix are ignored.
         * @param x column, counted from the left starting at 0, eg: 0
         * @param y row, counted from the top starting at 0, eg: 0
         * @param color the color, eg: NamedColor.Red
         */
        //% blockId=informatiktheater_matrixSetPixel
        //% block="%matrix| set pixel x %x| y %y| to color %color"
        //% block.loc.de="%matrix| setze Pixel x %x| y %y| auf Farbe %color"
        //% weight=40
        //% color.shadow=informatiktheater_namedColor
        //% subcategory="Matrix" group="Features"
        //% help=github:informatiktheater/docs/matrix
        setPixel(x: number, y: number, color: number): void {
            if (x < 0 || x >= this.width || y < 0 || y >= this.height) return;
            let index = 0;
            if (this.width == this.height && this.width != 16) {
                // 8x8 and 20x20: one row after the other
                index = y * this.width + x;
            } else if (x % 2 == 0) {
                // 16x16, 32x8 and 64x8: even columns run from top to bottom
                index = x * this.height + y;
            } else {
                // odd columns run from bottom to top
                index = x * this.height + (this.height - 1 - y);
            }
            this.strip.setPixelColor(index, color);
        }

        /**
         * Shows a text without clearing the matrix before. Each character has its own width.
         * @param text the text to show, eg: "Hello"
         * @param xOffset column of the first character, eg: 0
         * @param color the color, eg: NamedColor.White
         */
        //% blockId=informatiktheater_matrixShowText
        //% block="%matrix text: %text|shift: %xOffset|color: %color"
        //% block.loc.de="%matrix Text: %text|verschieben: %xOffset|Farbe: %color"
        //% color.shadow=informatiktheater_namedColor
        //% xOffset.defl=0 xOffset.min=0 xOffset.max=32
        //% subcategory="Matrix" group="Features"
        //% help=github:informatiktheater/docs/matrix
        showText(text: string, xOffset: number, color: number): void {
            const glyphs = glyphsForText(text);
            let x = xOffset;
            for (let i = 0; i < glyphs.length; i++) {
                this.drawBitmap(glyphs[i].rows, x, glyphs[i].width, GLYPH_HEIGHT, color, GLYPH_FIRST_BIT);
                x += glyphs[i].width + LETTER_SPACING;
            }
            this.strip.show();
        }

        /**
         * Scrolls a text from the right to the left across the matrix.
         * @param text the text to scroll, eg: "Hello"
         * @param speed steps per second from 1 to 200, eg: 50
         * @param color the color, eg: NamedColor.White
         */
        //% blockId=informatiktheater_matrixScrollText
        //% block="%matrix text: %text|speed (0-200): %speed|color: %color"
        //% block.loc.de="%matrix Fliesstext: %text|Geschwindigkeit: %speed|Farbe: %color"
        //% color.shadow=informatiktheater_namedColor
        //% speed.min=1 speed.max=200 speed.defl=40
        //% subcategory="Matrix" group="Features"
        //% help=github:informatiktheater/docs/matrix
        scrollText(text: string, speed: number, color: number): void {
            const glyphs = glyphsForText(text);
            const pause = Math.idiv(1000, Math.clamp(1, 200, Math.round(speed)));
            let textWidth = 0;
            for (let i = 0; i < glyphs.length; i++) {
                textWidth += glyphs[i].width + LETTER_SPACING;
            }

            this.strip.clear();
            for (let x = this.width; x > -textWidth; x--) {
                let glyphX = x;
                for (let i = 0; i < glyphs.length; i++) {
                    const glyph = glyphs[i];
                    if (glyphX < this.width && glyphX + glyph.width > 0) {
                        this.drawBitmap(glyph.rows, glyphX, glyph.width, GLYPH_HEIGHT, color, GLYPH_FIRST_BIT);
                    }
                    glyphX += glyph.width + LETTER_SPACING;
                }
                this.strip.show();
                basic.pause(pause);
                this.strip.clear();
            }
        }

        /**
         * Shows a pre-defined picture. It needs a 16x16 matrix and is ignored by other matrices.
         * @param icon the picture, eg: Icon.BigHeart
         * @param color the color, eg: NamedColor.Red
         */
        //% blockId=informatiktheater_matrixDrawIcon
        //% block="%matrix icon 16x16: %icon|color: %color"
        //% block.loc.de="%matrix Icon 16x16: %icon|Farbe: %color"
        //% color.shadow=informatiktheater_namedColor
        //% subcategory="Matrix" group="Features"
        //% help=github:informatiktheater/docs/matrix
        drawIcon(icon: Icon, color: number): void {
            if (this.width != ICON_SIZE || this.height != ICON_SIZE) return;
            this.drawBitmap(icons[icon], 0, ICON_SIZE, ICON_SIZE, color, ICON_FIRST_BIT);
            this.strip.show();
        }

        /**
         * Sets all LEDs from a list of rows and shows the result.
         * @param rows one ColorPattern per matrix row
         * @param rowCount number of rows
         * @param columnCount number of columns
         */
        setMatrix(rows: ColorPattern[], rowCount: number, columnCount: number): void {
            for (let y = 0; y < rowCount; y++) {
                const rowColors = rows[y].getColors();
                for (let x = 0; x < columnCount; x++) {
                    this.setPixel(x, y, rowColors[x]);
                }
            }
            this.show();
        }

        /**
         * Shows a pixel picture on a 16x16 matrix. Each row of the picture is one row of the matrix.
         */
        //% blockId=informatiktheater_setMatrix16
        //% block="matrix %matrix %c_0|%c_1|%c_2|%c_3|%c_4|%c_5|%c_6|%c_7|%c_8|%c_9|%c_10|%c_11|%c_12|%c_13|%c_14|%c_15"
        //% weight=10
        //% subcategory="Matrix" group="Features"
        //% c_0.shadow=informatiktheater_colorForLed16  c_1.shadow=informatiktheater_colorForLed16  c_2.shadow=informatiktheater_colorForLed16
        //% c_3.shadow=informatiktheater_colorForLed16  c_4.shadow=informatiktheater_colorForLed16  c_5.shadow=informatiktheater_colorForLed16
        //% c_6.shadow=informatiktheater_colorForLed16  c_7.shadow=informatiktheater_colorForLed16  c_8.shadow=informatiktheater_colorForLed16
        //% c_9.shadow=informatiktheater_colorForLed16  c_10.shadow=informatiktheater_colorForLed16  c_11.shadow=informatiktheater_colorForLed16
        //% c_12.shadow=informatiktheater_colorForLed16  c_13.shadow=informatiktheater_colorForLed16  c_14.shadow=informatiktheater_colorForLed16
        //% c_15.shadow=informatiktheater_colorForLed16
        //% help=github:informatiktheater/docs/matrix
        setMatrix16(
            c_0: ColorPattern, c_1: ColorPattern, c_2: ColorPattern, c_3: ColorPattern,
            c_4: ColorPattern, c_5: ColorPattern, c_6: ColorPattern, c_7: ColorPattern,
            c_8: ColorPattern, c_9: ColorPattern, c_10: ColorPattern, c_11: ColorPattern,
            c_12: ColorPattern, c_13: ColorPattern, c_14: ColorPattern, c_15: ColorPattern
        ): void {
            this.setMatrix([c_0, c_1, c_2, c_3, c_4, c_5, c_6, c_7, c_8, c_9, c_10, c_11, c_12, c_13, c_14, c_15], 16, 16);
        }


        /**
         * Shows a pixel picture on a 32x8 matrix. Each row of the picture is one row of the matrix.
         */
        //% blockId=informatiktheater_setMatrix32x8
        //% block="matrix %matrix %c_0|%c_1|%c_2|%c_3|%c_4|%c_5|%c_6|%c_7"
        //% weight=9
        //% subcategory="Matrix" group="Features"
        //% c_0.shadow=informatiktheater_colorForLed32  c_1.shadow=informatiktheater_colorForLed32  c_2.shadow=informatiktheater_colorForLed32
        //% c_3.shadow=informatiktheater_colorForLed32  c_4.shadow=informatiktheater_colorForLed32  c_5.shadow=informatiktheater_colorForLed32
        //% c_6.shadow=informatiktheater_colorForLed32  c_7.shadow=informatiktheater_colorForLed32
        //% help=github:informatiktheater/docs/matrix
        setMatrix32x8(
            c_0: ColorPattern, c_1: ColorPattern, c_2: ColorPattern, c_3: ColorPattern,
            c_4: ColorPattern, c_5: ColorPattern, c_6: ColorPattern, c_7: ColorPattern
        ): void {
            this.setMatrix([c_0, c_1, c_2, c_3, c_4, c_5, c_6, c_7], 8, 32);
        }

        /**
         * Draws a bitmap, vertically centered. Only the lit pixels of the bitmap are drawn.
         * @param bitmap one number per row, one bit per pixel (the highest bit is the leftmost pixel)
         * @param x column of the left edge of the bitmap
         * @param bitmapWidth number of columns of the bitmap
         * @param bitmapHeight number of rows of the bitmap
         * @param color the color of the lit pixels
         * @param firstBit the bit of the leftmost pixel
         */
        private drawBitmap(bitmap: number[], x: number, bitmapWidth: number, bitmapHeight: number, color: number, firstBit: number): void {
            const top = Math.idiv(this.height - bitmapHeight, 2);
            for (let column = 0; column < bitmapWidth; column++) {
                const mask = firstBit >> column;
                for (let row = 0; row < bitmapHeight; row++) {
                    if (bitmap[row] & mask) {
                        this.setPixel(x + column, top + row, color);
                    }
                }
            }
        }
    }

    /**
     * One row of 16 LEDs for a pixel picture. Pick the color of each LED.
     */
    //% blockId=informatiktheater_colorForLed16
    //% block="$c_1|$c_2|$c_3|$c_4|$c_5|$c_6|$c_7|$c_8|$c_9|$c_10|$c_11|$c_12|$c_13|$c_14|$c_15|$c_16"
    //% c_1.shadow="informatiktheater_colorPicker"  c_2.shadow="informatiktheater_colorPicker"
    //% c_3.shadow="informatiktheater_colorPicker"  c_4.shadow="informatiktheater_colorPicker"
    //% c_5.shadow="informatiktheater_colorPicker"  c_6.shadow="informatiktheater_colorPicker"
    //% c_7.shadow="informatiktheater_colorPicker"  c_8.shadow="informatiktheater_colorPicker"
    //% c_9.shadow="informatiktheater_colorPicker"  c_10.shadow="informatiktheater_colorPicker"
    //% c_11.shadow="informatiktheater_colorPicker"  c_12.shadow="informatiktheater_colorPicker"
    //% c_13.shadow="informatiktheater_colorPicker"  c_14.shadow="informatiktheater_colorPicker"
    //% c_15.shadow="informatiktheater_colorPicker"  c_16.shadow="informatiktheater_colorPicker"
    //% c_1.defl='#000000'  c_2.defl='#000000'  c_3.defl='#000000'  c_4.defl='#000000'
    //% c_5.defl='#000000'  c_6.defl='#000000'  c_7.defl='#000000'  c_8.defl='#000000'
    //% c_9.defl='#000000'  c_10.defl='#000000'  c_11.defl='#000000'  c_12.defl='#000000'
    //% c_13.defl='#000000'  c_14.defl='#000000'  c_15.defl='#000000'  c_16.defl='#000000'
    //% inlineInputMode=inline
    //% subcategory="Strip" group="Colors" weight=4
    //% help=github:informatiktheater/docs/matrix
    export function colorForLed16(
        c_1: number, c_2: number, c_3: number, c_4: number,
        c_5: number, c_6: number, c_7: number, c_8: number,
        c_9: number, c_10: number, c_11: number, c_12: number,
        c_13: number, c_14: number, c_15: number, c_16: number
    ): ColorPattern {
        return new ColorPattern([
            c_1, c_2, c_3, c_4, c_5, c_6, c_7, c_8,
            c_9, c_10, c_11, c_12, c_13, c_14, c_15, c_16
        ]);
    }

    /**
     * One row of 32 LEDs for a pixel picture. Pick the color of each LED.
     */
    //% blockId=informatiktheater_colorForLed32
    //% block="$c_1|$c_2|$c_3|$c_4|$c_5|$c_6|$c_7|$c_8|$c_9|$c_10|$c_11|$c_12|$c_13|$c_14|$c_15|$c_16|$c_17|$c_18|$c_19|$c_20|$c_21|$c_22|$c_23|$c_24|$c_25|$c_26|$c_27|$c_28|$c_29|$c_30|$c_31|$c_32"
    //% c_1.shadow="informatiktheater_colorPicker"  c_2.shadow="informatiktheater_colorPicker"
    //% c_3.shadow="informatiktheater_colorPicker"  c_4.shadow="informatiktheater_colorPicker"
    //% c_5.shadow="informatiktheater_colorPicker"  c_6.shadow="informatiktheater_colorPicker"
    //% c_7.shadow="informatiktheater_colorPicker"  c_8.shadow="informatiktheater_colorPicker"
    //% c_9.shadow="informatiktheater_colorPicker"  c_10.shadow="informatiktheater_colorPicker"
    //% c_11.shadow="informatiktheater_colorPicker"  c_12.shadow="informatiktheater_colorPicker"
    //% c_13.shadow="informatiktheater_colorPicker"  c_14.shadow="informatiktheater_colorPicker"
    //% c_15.shadow="informatiktheater_colorPicker"  c_16.shadow="informatiktheater_colorPicker"
    //% c_17.shadow="informatiktheater_colorPicker"  c_18.shadow="informatiktheater_colorPicker"
    //% c_19.shadow="informatiktheater_colorPicker"  c_20.shadow="informatiktheater_colorPicker"
    //% c_21.shadow="informatiktheater_colorPicker"  c_22.shadow="informatiktheater_colorPicker"
    //% c_23.shadow="informatiktheater_colorPicker"  c_24.shadow="informatiktheater_colorPicker"
    //% c_25.shadow="informatiktheater_colorPicker"  c_26.shadow="informatiktheater_colorPicker"
    //% c_27.shadow="informatiktheater_colorPicker"  c_28.shadow="informatiktheater_colorPicker"
    //% c_29.shadow="informatiktheater_colorPicker"  c_30.shadow="informatiktheater_colorPicker"
    //% c_31.shadow="informatiktheater_colorPicker"  c_32.shadow="informatiktheater_colorPicker"
    //% c_1.defl='#000000'  c_2.defl='#000000'  c_3.defl='#000000'  c_4.defl='#000000'
    //% c_5.defl='#000000'  c_6.defl='#000000'  c_7.defl='#000000'  c_8.defl='#000000'
    //% c_9.defl='#000000'  c_10.defl='#000000'  c_11.defl='#000000'  c_12.defl='#000000'
    //% c_13.defl='#000000'  c_14.defl='#000000'  c_15.defl='#000000'  c_16.defl='#000000'
    //% c_17.defl='#000000'  c_18.defl='#000000'  c_19.defl='#000000'  c_20.defl='#000000'
    //% c_21.defl='#000000'  c_22.defl='#000000'  c_23.defl='#000000'  c_24.defl='#000000'
    //% c_25.defl='#000000'  c_26.defl='#000000'  c_27.defl='#000000'  c_28.defl='#000000'
    //% c_29.defl='#000000'  c_30.defl='#000000'  c_31.defl='#000000'  c_32.defl='#000000'
    //% inlineInputMode=inline
    //% subcategory="Strip" group="Colors" weight=3
    //% help=github:informatiktheater/docs/matrix
    export function colorForLed32(
        c_1: number, c_2: number, c_3: number, c_4: number,
        c_5: number, c_6: number, c_7: number, c_8: number,
        c_9: number, c_10: number, c_11: number, c_12: number,
        c_13: number, c_14: number, c_15: number, c_16: number,
        c_17: number, c_18: number, c_19: number, c_20: number,
        c_21: number, c_22: number, c_23: number, c_24: number,
        c_25: number, c_26: number, c_27: number, c_28: number,
        c_29: number, c_30: number, c_31: number, c_32: number
    ): ColorPattern {
        return new ColorPattern([
            c_1, c_2, c_3, c_4, c_5, c_6, c_7, c_8,
            c_9, c_10, c_11, c_12, c_13, c_14, c_15, c_16,
            c_17, c_18, c_19, c_20, c_21, c_22, c_23, c_24,
            c_25, c_26, c_27, c_28, c_29, c_30, c_31, c_32
        ]);
    }
}
