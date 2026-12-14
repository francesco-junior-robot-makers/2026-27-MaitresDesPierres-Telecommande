/**
 * Code de la Télécommande
 */
led.enable(false)
basic.forever(function () {
    pins.digitalWritePin(DigitalPin.P16, 0)
})
