# Input

Blocks for push-buttons, the ultrasonic sensor, the rotary encoder and the battery of the board.

## Initialize ultrasonic sensor

```sig
informatiktheater.initUltrasonic(informatiktheater.UltrasonicPort.P2P1)
```

Selects the connector of the ultrasonic sensor: P2/P1 or P14/P13. Without this block P2/P1 is used.

## Ultrasonic distance

```sig
informatiktheater.ultrasonicDistance()
```

Measures the distance to an object in centimeters. It returns 0 when no object is found.

```typescript
informatiktheater.initUltrasonic(informatiktheater.UltrasonicPort.P14P13)
basic.showNumber(informatiktheater.ultrasonicDistance())
```

## On push-button pressed

```sig
informatiktheater.onButtonPressed(informatiktheater.ButtonPort.P16, function () {})
```

Runs code when a push-button (or a step mat) on a connector is pressed. A pressed button connects the connector to ground.

## On push-button released

```sig
informatiktheater.onButtonReleased(informatiktheater.ButtonPort.P16, function () {})
```

Runs code when the push-button is released.

## On push-button on/off

```sig
informatiktheater.onButtonToggled(informatiktheater.ButtonPort.P16, function (switchedOn) {})
```

Runs code with every press. The state `switchedOn` changes between false and true with each press.

```typescript
informatiktheater.onButtonToggled(informatiktheater.ButtonPort.P16, function (switchedOn) {
    basic.showNumber(switchedOn ? 1 : 0)
})
```

## On rotary encoder turned

```sig
informatiktheater.onEncoderTurned(informatiktheater.RotationDirection.Clockwise, function () {})
```

Runs code when the rotary encoder is turned one step in a direction. The encoder uses the connectors P14, P13 and P16.

## On rotary encoder pressed

```sig
informatiktheater.onEncoderPressed(function () {})
```

Runs code when the rotary encoder is pressed. This is the same as a push-button on P16.

## Battery voltage

```sig
informatiktheater.batteryVoltage()
```

Returns the battery voltage in millivolts that the board reported last. The value is 0 until the board has sent its first report.

## Beep when battery is low

```sig
informatiktheater.warnOnLowBattery(6800)
```

Plays a warning tone as long as the battery voltage is below the given limit in millivolts.

```typescript
informatiktheater.warnOnLowBattery(6800)
```
