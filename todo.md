# Priorities

1. Get extent generation working
    - Create boundary state shared between map/extent inputs
    - Have leaflet draw boundary in map when valid boundary is in the form
    - Add draw extent functionality to map
    - Ensure boundaries are updating properly in input fields after extent is drawn

2. Start scaffolding the data section of the sidebar

3. Solidify DEM portion
    - Add a dropdown to select DEM type. Make this dropdown disabled unless etent is defined
    - Have list of available DEM product types refresh every time boundary state is changed
    - On boundary defenition (maybe refresh at first but not ideal ux) have a recommended DEM product type based on extent size (low low low priority)

4. Get DEM downloading working. 

5. Add soil conservation, NOAA Atlas, HUC boundaries, streamlines/streamstats, Weather/wunderground data. Prioritize list later.