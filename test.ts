// Tests for the informatiktheater extension. This file is not compiled when the
// extension is used as a library.
//
// How to test
//   1. In the simulator everything runs without errors. The NeoPixel strip and the
//      matrix are drawn next to the micro:bit. Hardware access (board, ultrasonic
//      sensor, buttons, rotary encoder) is skipped or reads 0 there.
//   2. On real hardware, connect the Hiwonder Startbit V2 board with
//        - a NeoPixel strip with 24 LEDs on P2,
//        - a 16x16 NeoPixel matrix on P1,
//        - a push-button on P16 and an ultrasonic sensor on P14/P13
//          (the rotary encoder uses P14, P13 and P16, so it replaces both),
//        - a DC motor on M1 and a servo on S1,
//      then download this test to the micro:bit and watch the steps below.
//
// Every step shows what it expects. A step passes when you see exactly that.

// Colors ---------------------------------------------------------------------
// Expect: 0xff0000, 0x800000 and 0x00ff00 as numbers. A failed check shows "X".
function check(ok: boolean) {
    if (!ok) {
        basic.showIcon(IconNames.No);
        control.panic(1);
    }
}
check(informatiktheater.namedColor(informatiktheater.NamedColor.Red) == 0xff0000);
check(informatiktheater.rgb(128, 0, 0) == 0x800000);
check(informatiktheater.unpackGreen(informatiktheater.hsl(120, 99, 50)) > 240);
check(informatiktheater.unpackGreen(informatiktheater.hueColor(85)) > 200);

// Strip ----------------------------------------------------------------------
// Expect: the strip shows red, green and blue, then a rainbow that rotates once
// around the strip, then it goes dark.
const strip = informatiktheater.createStrip(informatiktheater.StripPin.P2, 24, informatiktheater.PowerSource.Internal);
check(strip.length() == 24);
strip.setBrightness(100);
strip.setPixels(0, informatiktheater.namedColor(informatiktheater.NamedColor.Red), 1);
strip.setPixels(1, informatiktheater.namedColor(informatiktheater.NamedColor.Green), 1);
strip.setPixels(2, informatiktheater.namedColor(informatiktheater.NamedColor.Blue), 1);
strip.show();
basic.pause(1000);
strip.showRainbow(1, 255);
basic.pause(500);
for (let i = 0; i < strip.length(); i++) {
    strip.rotate(1);
    strip.show();
    basic.pause(50);
}
strip.showColor(informatiktheater.namedColor(informatiktheater.NamedColor.Yellow));
basic.pause(500);
// Expect: only the first LED stays lit after shifting, the others turn off.
strip.clear();
strip.setPixelColor(0, 0xffffff);
strip.shift(1);
strip.show();
basic.pause(500);
strip.clear();
strip.show();

// Matrix ---------------------------------------------------------------------
// Expect: the heart icon in red for one second, the text "Hi äöü" in white,
// the word "Test" scrolling from right to left, then one blue pixel in the top
// left corner and one green pixel in the bottom right corner.
const matrix = informatiktheater.createMatrix(informatiktheater.MatrixPin.P1, informatiktheater.MatrixSize.Size16x16, informatiktheater.PowerSource.Internal);
matrix.setBrightness(32);
matrix.drawIcon(informatiktheater.Icon.BigHeart, informatiktheater.namedColor(informatiktheater.NamedColor.Red));
basic.pause(1000);
matrix.clear();
matrix.showText("Hi äöü", 0, informatiktheater.namedColor(informatiktheater.NamedColor.White));
basic.pause(1000);
matrix.clear();
matrix.scrollText("Test", 100, informatiktheater.namedColor(informatiktheater.NamedColor.Orange));
matrix.clear();
matrix.setPixel(0, 0, informatiktheater.namedColor(informatiktheater.NamedColor.Blue));
matrix.setPixel(15, 15, informatiktheater.namedColor(informatiktheater.NamedColor.Green));
matrix.setPixel(16, 16, informatiktheater.namedColor(informatiktheater.NamedColor.Red)); // outside, must be ignored
matrix.show();
basic.pause(1000);
// Expect: a red diagonal line from the top left to the bottom right corner.
const black = informatiktheater.colorForLed16(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
matrix.setMatrix16(
    informatiktheater.colorForLed16(0xff0000, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0),
    informatiktheater.colorForLed16(0, 0xff0000, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0),
    black, black, black, black, black, black, black, black, black, black, black, black,
    informatiktheater.colorForLed16(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0xff0000, 0),
    informatiktheater.colorForLed16(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0xff0000));
basic.pause(1000);
matrix.clear();

// Board ----------------------------------------------------------------------
// Expect on hardware: the servo on S1 moves to 0 degrees, then to 180 degrees,
// motor 1 runs forward at half speed for one second and stops. The battery voltage
// is shown in millivolts after a short while (for example 7400).
informatiktheater.setServo(informatiktheater.ServoChannel.S1, 0, 500);
basic.pause(700);
informatiktheater.setServo(informatiktheater.ServoChannel.S1, 180, 500);
basic.pause(700);
informatiktheater.runMotor(informatiktheater.MotorSelection.Motor1, informatiktheater.MotorDirection.Forward, 50);
basic.pause(1000);
informatiktheater.stopMotor(informatiktheater.MotorSelection.Both);
informatiktheater.warnOnLowBattery(6800);
basic.pause(500);
basic.showNumber(informatiktheater.batteryVoltage()); // 0 in the simulator

// Input ----------------------------------------------------------------------
// Expect on hardware: pressing the push-button on P16 shows "P", releasing it
// shows "R", each press also switches between "1" and "0". The rotary encoder
// switch uses the same connector P16, so connect either the button or the encoder
// to test its part. Pressing the encoder shows a heart. Holding a hand 10 cm in
// front of the ultrasonic sensor shows about 10 when button A is pressed.
// Turning the rotary encoder shows ">" (clockwise) or "<" (counterclockwise).
informatiktheater.onButtonPressed(informatiktheater.ButtonPort.P16, function () {
    basic.showString("P");
});
informatiktheater.onButtonReleased(informatiktheater.ButtonPort.P16, function () {
    basic.showString("R");
});
informatiktheater.onButtonToggled(informatiktheater.ButtonPort.P16, function (switchedOn) {
    basic.showNumber(switchedOn ? 1 : 0);
});
informatiktheater.initUltrasonic(informatiktheater.UltrasonicPort.P14P13);
input.onButtonPressed(Button.A, function () {
    basic.showNumber(informatiktheater.ultrasonicDistance());
});
informatiktheater.onEncoderTurned(informatiktheater.RotationDirection.Clockwise, function () {
    basic.showString(">");
});
informatiktheater.onEncoderTurned(informatiktheater.RotationDirection.Counterclockwise, function () {
    basic.showString("<");
});
informatiktheater.onEncoderPressed(function () {
    basic.showIcon(IconNames.Heart);
});
