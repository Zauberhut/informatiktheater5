# Strip

Blocks for NeoPixel strips (WS2812B LEDs). The colors are collected in the strip first and are sent to the LEDs when `show` runs.

## Create strip

```sig
informatiktheater.createStrip(informatiktheater.StripPin.P2, 24, informatiktheater.PowerSource.Internal)
```

Creates a strip on a connector of the board (or on the LEDs of the board itself) with a number of LEDs.
Choose the power source **internal** when the board powers the LEDs. Then the brightness is lowered automatically so that the LEDs do not draw more than about 800 mA. Choose **external** when the LEDs have their own power supply.

```typescript
let strip = informatiktheater.createStrip(informatiktheater.StripPin.P2, 24, informatiktheater.PowerSource.Internal)
```

## Show color

```sig
strip.showColor(informatiktheater.namedColor(informatiktheater.NamedColor.Red))
```

Lights all LEDs in one color and shows it.

## Show rainbow

```sig
strip.showRainbow(1, 255)
```

Shows a rainbow from a start position to an end position on the color wheel (0 to 255) and shows it.

## Set color of NeoPixel

```sig
strip.setPixels(0, informatiktheater.namedColor(informatiktheater.NamedColor.Blue), 3)
```

Sets the color of a number of LEDs, beginning at the given LED (the first LED is 0). The change is visible after `show`.

## Show

```sig
strip.show()
```

Sends the colors to the LEDs.

## Clear

```sig
strip.clear()
```

Turns all LEDs off in memory. The change is visible after `show`.

## Length

```sig
strip.length()
```

Gets the number of LEDs in the strip.

## Set brightness

```sig
strip.setBrightness(150)
```

Sets the brightness from 0 (off) to 255 (full).

## Shift pixels

```sig
strip.shift(1)
```

Moves all colors along the strip. The LEDs that become free are turned off.

## Rotate pixels

```sig
strip.rotate(1)
```

Moves all colors along the strip. The colors that leave the strip come back at the other end.

```typescript
let strip = informatiktheater.createStrip(informatiktheater.StripPin.P2, 24, informatiktheater.PowerSource.Internal)
strip.showRainbow(1, 255)
for (let i = 0; i < strip.length(); i++) {
    strip.rotate(1)
    strip.show()
    basic.pause(50)
}
```

Colors are plain numbers in the form 0xRRGGBB. The color blocks at the end of the strip category fit into every color slot of the strip and matrix blocks.

## Named color

```sig
informatiktheater.namedColor(informatiktheater.NamedColor.Red)
```

Gets one of the well-known colors: red, orange, yellow, green, blue, indigo, violet, pink, white and black (which switches the LED off).

## Red green blue

```sig
informatiktheater.rgb(255, 128, 0)
```

Mixes a color from red, green and blue. Each part goes from 0 to 255.

## Hue

```sig
informatiktheater.hueColor(85)
```

Gets a fully saturated color from the color wheel. The hue goes from 0 to 255.

## Color picker

A block with a field to pick a color. It is used in the rows of pixel pictures for the matrix.

## Pixel picture rows

```sig
informatiktheater.colorForLed16(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)
```

A row of 16 colors (or 32 colors for `colorForLed32`) to build a pixel picture. See [matrix](/docs/matrix).

## See also

[matrix](/docs/matrix)
