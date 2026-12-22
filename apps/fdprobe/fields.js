module.exports={
  "de.bmw.body.Light": {
    "IndicatorSteeringColumn": "s",
    "_optional": "BC"
  },
  "de.bmw.infotainment.GPSData": {
    "_instances": "1",
    "_optional": "height field test",
    "GPSPositionCAN": "s",
    "GPSPositionExtendedCAN": "s"
  },
  "de.bmw.infotainment.vehicle.CDS": {
    "statusEngineSpeed2": "rs",
    "statusEngineTemperature": "rs",
    "_optional": "Parked signal test"
  },
  "de.bmw.infotainment.vehicle.Vehicle2": {
    "statusCarSpeed2": "rs",
    "_optional": "Parked signal test"
  },
  "de.bmw.infrastructure.VehicleInformation": {
    "statusGearboxDrive": "s",
    "DataPowerTrain2": "s",
    "_optional": "Parked signal test"
  },
  "de.bmw.infotainment.KombiIF": {
    "statusRangeTankStatus": "rs",
    "statusBordcomputerAverage": "rs",
    "_optional": "Parked signal test"
  },
  "de.bmw.infrastructure.EnvironmentalInformation": {
    "ExteriorTemperature": "s",
    "_optional": "Parked signal test"
  },
  "de.bmw.infotainment.drivingexcitement.FES": {
    "statusFESVehicleDynamicSwitchHMI": "rs",
    "_optional": "Parked signal test"
  },
  "de.bmw.infotainment.vehicle.TPMS": {
    "statusTyrePressure": "rs",
    "statusTyreTemperature": "rs",
    "_optional": "Parked signal test"
  }
};
