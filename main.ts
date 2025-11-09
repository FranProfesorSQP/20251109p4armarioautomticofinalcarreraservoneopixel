led.enable(false)
let puerta = false
let strip = neopixel.create(DigitalPin.P1, 1, NeoPixelMode.RGB_RGB)
basic.forever(function () {
    if (pins.digitalReadPin(DigitalPin.P2) == 0) {
        puerta = !(puerta)
        if (puerta == true) {
            strip.showColor(neopixel.colors(NeoPixelColors.White))
            pins.servoWritePin(AnalogPin.P7, 0)
        } else {
            pins.servoWritePin(AnalogPin.P7, 180)
            strip.showColor(neopixel.colors(NeoPixelColors.Black))
        }
    }
})
