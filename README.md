# Christmas-Card

Christmas card display

# To add a year

1. Create new year folder
2. Create xmas-year.csv When editing in Excel save as CSV Unicode!
3. Create and add originals (images)
4. Edit `tool/src/index.ts` for correct year
5. Comment out line 137 `await processSizes(cardData, year, sizesFile, destDirFront, destDirBack);`
6. `cd tool`
7. `npm run start:dev`
8. Run `script.cmd` that was created
9. Uncomment out line 137 `await processSizes(cardData, year, sizesFile, destDirFront, destDirBack);`
10. `npm run start:dev`
11. Update `years.ts` to include new year
12. Run update to copy changes to server.
13. Copy the new year folder

# TODO

Simplify above to.

1. Add new year folder with CSV and Images
2. Run update command
