// Paste the published CSV URL (not the normal spreadsheet edit URL).
window.SEPAL_CONFIG = {
  mammalianCsvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSqrs7MxjJupoChwxYRKzvxJJz2qbQLDfVFfrNZUagAOZjSp2tOD641iSdxNhEbg17fW25SCgFhcfev/pub?gid=0&single=true&output=csv",
  refreshMinutes: 5,
  staleMinutes: 20,
  // Illustrative dashboard warning thresholds; confirm with your lab.
  co2Tolerance: 0.2,
  temperatureTolerance: 0.5,
  warningMinutes: 10,
  incubators: [
    {id: "42473840", name: "Incubator 1", model: "HERAcell VIOS 250i"},
    {id: "42473841", name: "Incubator 2", model: "HERAcell VIOS 250i"},
    //{id: "43089810", name: "Incubator 3", model: "HERAcell VIOS 250i LK"}
  ]
};
