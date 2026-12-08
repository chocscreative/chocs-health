# Chocs Health

[Open the private app](https://script.google.com/macros/s/AKfycbwG03QI5KGzBLMXYSPpDOe3Sv5sB5-tXUvgv9VLiXuX5r0UyNHALd_jAGYiA4U6OpmsFw/exec)

Sign in with the Chocs Creative Google account. If Google shows “Page not found” in a browser with multiple accounts signed in, try a separate browser profile with only that account.

## Download and run

On GitHub, select **Code → Download ZIP**. The project needs an authenticated Apps Script deployment to read or write Google Sheets. The browser interface can be opened locally for layout inspection.

- `Code.gs`, `Index.html`, and `appsscript.json` are the Apps Script source. Deploy as the owner with access set to **Only myself**. A new project creates a fresh private log on first use. The current deployment keeps its existing log.
- `launcher/` contains a standalone web shortcut and the approved C artwork in 32, 192 and 512 px sizes. Serve that folder over HTTPS to use its web app manifest. The shortcut opens the existing authenticated deployment.
- Text, photo suggestions and voice transcripts are reviewed before saving. Photos and audio are processed in the browser. Model downloads require internet access and may take time.

## Australian nutrition data

Use the [FSANZ Australian Food Composition Database release 3](https://www.foodstandards.gov.au/science-data/food-nutrient-databases/afcd/data-files) as the source for standard Australian foods. Its [data user licence](https://www.foodstandards.gov.au/science-data/monitoringnutrients/afcd/datauserlicenceagreement) must be accepted before incorporating the workbook. The database values represent sampled foods and can vary by batch, preparation and brand. The repository contains no personal log records or FSANZ workbook data.
