module.exports={
  "de.bmw.body.Light": {
    "IndicatorSteeringColumn": "s",
    "_optional": "BC"
  },
  "de.bmw.infotainment.navigation.positioning.Positioning": {
    "_instances": "Main_Instance",
    "_optional": "height field test",
    "currentLocation": "s",
    "rawPositionData": "s"
  },
  "de.bmw.infotainment.navigation.PositioningCAN": {
    "_instances": "1",
    "_optional": "height field test",
    "statusGpsPosition": "s",
    "statusGpsPositionExtension": "s"
  },
  "de.bmw.infotainment.GPSData": {
    "_instances": "1",
    "_optional": "height field test",
    "GPSPositionCAN": "s",
    "GPSPositionExtendedCAN": "s"
  }
}